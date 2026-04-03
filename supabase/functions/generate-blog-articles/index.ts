import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY)
      throw new Error("Supabase credentials not configured");

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // Step 1: Generate article ideas with AI
    const today = new Date().toISOString().split("T")[0];
    const ideaResponse = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            {
              role: "system",
              content: `You are a content strategist for MAIA, a consulting firm that implements autonomous AI agents for mid-size and large enterprises. MAIA's services include: operational audits, design and deployment of autonomous AI agents for sales, support, operations, and finance. Target audience: CEOs, COOs, VP of Operations, decision-makers at companies with 50-5000 employees.

Your job is to generate blog article ideas that:
1. Reference real, current AI industry trends, reports, or news from major sources (Gartner, McKinsey, BCG, Deloitte, etc.)
2. Create urgency and FOMO for companies not yet using autonomous AI
3. Position MAIA as the expert partner that already delivers these results
4. Are data-driven with specific percentages, statistics, and projections
5. Appeal to business decision-makers, not technical audiences`,
            },
            {
              role: "user",
              content: `Generate exactly 2 blog article ideas for the date ${today}. For each, provide a JSON object. Return ONLY a JSON array, no markdown.

Each object must have:
- "slug": URL-friendly slug in Spanish (lowercase, hyphens)
- "title_es": Compelling Spanish title (max 80 chars) with a specific data point or provocative claim
- "title_en": English translation
- "excerpt_es": Spanish excerpt (max 200 chars) that creates urgency
- "excerpt_en": English translation
- "content_es": Array of exactly 4 paragraphs in Spanish. Each paragraph must be 3-5 sentences. P1: Hook with real data/report. P2: Industry context and what leaders are doing. P3: Implications for companies that don't act. P4: How MAIA solves this (mention specific services: operational audit, autonomous agents, committed KPIs).
- "content_en": Array of exactly 4 paragraphs in English (translations of content_es)
- "image_prompt": A detailed prompt (in English) for generating a striking, professional, futuristic image that would visually represent this article. Think: dramatic lighting, corporate-futuristic aesthetic, holographic elements, data visualization, executive environments.`,
            },
          ],
          tools: [
            {
              type: "function",
              function: {
                name: "generate_articles",
                description: "Generate blog article data",
                parameters: {
                  type: "object",
                  properties: {
                    articles: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          slug: { type: "string" },
                          title_es: { type: "string" },
                          title_en: { type: "string" },
                          excerpt_es: { type: "string" },
                          excerpt_en: { type: "string" },
                          content_es: {
                            type: "array",
                            items: { type: "string" },
                          },
                          content_en: {
                            type: "array",
                            items: { type: "string" },
                          },
                          image_prompt: { type: "string" },
                        },
                        required: [
                          "slug",
                          "title_es",
                          "title_en",
                          "excerpt_es",
                          "excerpt_en",
                          "content_es",
                          "content_en",
                          "image_prompt",
                        ],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["articles"],
                  additionalProperties: false,
                },
              },
            },
          ],
          tool_choice: {
            type: "function",
            function: { name: "generate_articles" },
          },
        }),
      }
    );

    if (!ideaResponse.ok) {
      const errText = await ideaResponse.text();
      console.error("AI idea generation failed:", ideaResponse.status, errText);
      if (ideaResponse.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limited, try again later" }),
          {
            status: 429,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      if (ideaResponse.status === 402) {
        return new Response(
          JSON.stringify({ error: "Credits exhausted, please add funds" }),
          {
            status: 402,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      throw new Error(`AI gateway error: ${ideaResponse.status}`);
    }

    const ideaData = await ideaResponse.json();
    const toolCall = ideaData.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) throw new Error("No tool call in AI response");

    const { articles } = JSON.parse(toolCall.function.arguments);
    console.log(`Generated ${articles.length} article ideas`);

    const results = [];

    for (const article of articles) {
      // Step 2: Generate image for each article
      let imageUrl = null;
      try {
        const imgResponse = await fetch(
          "https://ai.gateway.lovable.dev/v1/chat/completions",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${LOVABLE_API_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "google/gemini-3.1-flash-image-preview",
              messages: [
                {
                  role: "user",
                  content: `Generate a high-quality, professional, widescreen (16:9) blog header image: ${article.image_prompt}. Style: cinematic lighting, corporate-futuristic, deep blues and teals with accent lighting, photorealistic quality, no text overlay.`,
                },
              ],
              modalities: ["image", "text"],
            }),
          }
        );

        if (imgResponse.ok) {
          const imgData = await imgResponse.json();
          const base64 =
            imgData.choices?.[0]?.message?.images?.[0]?.image_url?.url;

          if (base64) {
            // Extract base64 data and upload to storage
            const base64Data = base64.replace(
              /^data:image\/\w+;base64,/,
              ""
            );
            const binaryStr = atob(base64Data);
            const bytes = new Uint8Array(binaryStr.length);
            for (let i = 0; i < binaryStr.length; i++) {
              bytes[i] = binaryStr.charCodeAt(i);
            }

            const fileName = `${article.slug}-${Date.now()}.jpg`;
            const { error: uploadError } = await supabase.storage
              .from("blog-images")
              .upload(fileName, bytes, {
                contentType: "image/jpeg",
                upsert: true,
              });

            if (!uploadError) {
              const {
                data: { publicUrl },
              } = supabase.storage
                .from("blog-images")
                .getPublicUrl(fileName);
              imageUrl = publicUrl;
              console.log(`Image uploaded: ${fileName}`);
            } else {
              console.error("Upload error:", uploadError);
            }
          }
        } else {
          console.error(
            "Image generation failed:",
            imgResponse.status,
            await imgResponse.text()
          );
        }
      } catch (imgErr) {
        console.error("Image generation error:", imgErr);
      }

      // Step 3: Insert article into database
      const { data, error } = await supabase
        .from("blog_articles")
        .insert({
          slug: article.slug,
          image_url: imageUrl,
          date: today,
          author: "MAIA Research",
          title_es: article.title_es,
          title_en: article.title_en,
          excerpt_es: article.excerpt_es,
          excerpt_en: article.excerpt_en,
          content_es: article.content_es,
          content_en: article.content_en,
          published: true,
        })
        .select()
        .single();

      if (error) {
        console.error("Insert error:", error);
        // If slug conflict, add timestamp
        if (error.code === "23505") {
          const { data: retryData, error: retryError } = await supabase
            .from("blog_articles")
            .insert({
              slug: `${article.slug}-${Date.now()}`,
              image_url: imageUrl,
              date: today,
              author: "MAIA Research",
              title_es: article.title_es,
              title_en: article.title_en,
              excerpt_es: article.excerpt_es,
              excerpt_en: article.excerpt_en,
              content_es: article.content_es,
              content_en: article.content_en,
              published: true,
            })
            .select()
            .single();

          if (!retryError) results.push(retryData);
        }
      } else {
        results.push(data);
      }
    }

    console.log(`Successfully created ${results.length} articles`);

    return new Response(
      JSON.stringify({
        success: true,
        articles_created: results.length,
        articles: results,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("generate-blog-articles error:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
