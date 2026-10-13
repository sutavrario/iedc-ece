import "dotenv/config";

async function testNotion() {
  const fundingDbId = "3e04630d905d80e79ac3e74a5e1ee1b8";
  
  console.log("Using key:", process.env.NOTION_SECRET_KEY);
  
  const headers = {
    "Authorization": `Bearer ${process.env.NOTION_SECRET_KEY}`,
    "Notion-Version": "2022-06-28",
    "Content-Type": "application/json"
  };

  const response = await fetch(`https://api.notion.com/v1/databases/${fundingDbId}/query`, {
    method: 'POST',
    headers,
    body: JSON.stringify({})
  });
  
  if (!response.ok) {
    const errorText = await response.text();
    console.error(`Notion API error: ${response.status} ${response.statusText}`, errorText);
    return;
  }
  
  const data = await response.json();
  console.log("Success! Found", data.results.length, "items.");
}

testNotion();
