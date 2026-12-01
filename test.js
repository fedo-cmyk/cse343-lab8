const B = "http://localhost:3000";
const cases = [
 ["POST","/posts",{name:"Hello",content:"My first post"},201],
 ["POST","/posts",{name:"No content"},400],
 ["GET","/posts",null,200],
 ["GET","/posts/ID",null,200],
 ["PUT","/posts/ID",{name:"Hello (edited)",content:"Updated text"},200],
 ["POST","/posts/ID/comments",{comment:"Nice post!"},201],
 ["POST","/posts/ID/comments",{},400],
 ["GET","/posts/ID/comments",null,200],
 ["DELETE","/posts/ID",null,204],
 ["GET","/posts/ID",null,404],
 ["GET","/posts/ID/comments",null,404],
 ["PUT","/posts/99",{name:"a",content:"b"},404],
 ["DELETE","/posts/99",null,404],
 ["POST","/posts/99/comments",{comment:"x"},404],
 ["OPTIONS","/posts",null,204],
];
(async () => {
  let pass = 0, id;
  for (const [m,p,b,want] of cases) {
    const path = p.replace("ID", id);
    const r = await fetch(B+path,{method:m,headers:{"Content-Type":"application/json"},body:b?JSON.stringify(b):undefined});
    const ok = r.status === want; pass += ok;
    const text = await r.text();
    if (m === "POST" && path === "/posts" && ok && want === 201) id = JSON.parse(text).id;
    console.log(m,path,b?JSON.stringify(b):"","->",r.status,text,ok?"PASS":"FAIL");
  }
  console.log(`${pass}/${cases.length} passed`);
})();
