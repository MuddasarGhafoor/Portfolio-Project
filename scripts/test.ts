import bcrypt from "bcryptjs";

const password = "Furqan26.";
const hash = "$2b$10$Ixp.HNAfOfT7aanNZDPuWO1xkr.giJlVYfR4q478O83/Ee5KoOZii";

(async () => {
  const result = await bcrypt.compare(password, hash);
  console.log(result);
})();