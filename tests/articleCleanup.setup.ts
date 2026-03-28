import { test as setup, expect } from '@playwright/test';

setup('delete article', async({request})=>{
const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${process.env.SLUGID}`)
expect(deleteArticleResponse.status()).toEqual(204)

console.log("Running teardown...");
try {
  const res = await request.delete(`/cleanup`);
  console.log("Status:", res.status());
  console.log("Body:", await res.text());
} catch (err) {
  console.error("Teardown error:", err);
}


})
