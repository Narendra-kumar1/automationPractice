import fs from "fs";


function createLogin(user){

fs.writeFileSync(
  "test-data/user.json",
  JSON.stringify(user)
);
}

export default createLogin