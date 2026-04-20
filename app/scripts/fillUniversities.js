import fetch from "node-fetch";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables");
}


const supabase = createClient(supabaseUrl, supabaseKey);

function randomRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomIELTS() {
  const scores = [5.5, 6.0, 6.5, 7.0, 7.5];
  return scores[Math.floor(Math.random() * scores.length)];
}

async function fillData() {
  const { data: universities, error } = await supabase
    .from("universities")
    .select("id,title")
    .limit(10000);

  if (error) {
    console.log("Error fetching universities:", error);
    return;
  }

  for (const uni of universities) {
    const name = uni.title.replace(/\s+/g, "_");

    try {
      const res = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${name}`
      );

      const data = await res.json();

      // Fallback: try Wikidata if Wikipedia has no description
      let wikidataDescription = null;
      if (!data.extract) {
        try {
          const wd = await fetch(`https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${uni.title}&language=en&format=json`);
          const wdData = await wd.json();

          if (wdData.search && wdData.search.length > 0) {
            wikidataDescription = wdData.search[0].description || null;
          }
        } catch (e) {
          console.log("Wikidata fallback failed for:", uni.title);
        }
      }

      // Fetch additional data from OpenAlex
      let openalexCountry = null;
      let openalexCity = null;
      let openalexWebsite = null;
      try {
        const oa = await fetch(`https://api.openalex.org/institutions?search=${encodeURIComponent(uni.title)}`);
        const oaData = await oa.json();

        if (oaData.results && oaData.results.length > 0) {
          const inst = oaData.results[0];
          openalexCountry = inst.country_code || null;
          openalexCity = inst.city || null;
          openalexWebsite = inst.homepage_url || null;
        }
      } catch (e) {
        console.log("OpenAlex lookup failed for:", uni.title);
      }

      const description = data.extract || wikidataDescription || `${uni.title} is a recognized university offering various academic programs for international and local students.`;
      const image = data.thumbnail?.source || `https://source.unsplash.com/featured/?university,campus`;

      if (!description) {
        console.log("No Wikipedia description for:", uni.title);
      }

      await supabase
        .from("universities")
        .update({
          description: description,
          image: image,
          ranking: randomRange(1, 1000),
          students: randomRange(2000, 50000),
          price: randomRange(3000, 40000),
          ielts: randomIELTS(),
          country: openalexCountry,
          city: openalexCity,
          website: openalexWebsite
        })
        .eq("id", uni.id);

      console.log("Updated:", uni.title);
    } catch (err) {
      console.log("Skipped:", uni.title, err.message);
    }
  }

  console.log("Finished processing universities.");
}

fillData();