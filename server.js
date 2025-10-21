import os from "os";

console.log("📊 INFORMAÇÕES DO SISTEMA\n");

console.log("🖥️  Tipo do sistema: " + os.type());
console.log("🧰 Plataforma: " + os.platform());
console.log("🏗️  Arquitetura: " + os.arch());

console.log("\n 💾 MEMÓRIA");

console.log("📦 Memória total:  " + (os.totalmem() / 1024 / 1024 / 1024).toFixed(2) + " GB");
console.log("📭 Memória livre:  " + (os.freemem() / 1024 / 1024 / 1024).toFixed(2) + " GB");

console.log("\n🧠 PROCESSADOR(ES)");

const cpus = os.cpus();
cpus.forEach((cpu, index) => {
  console.log(`⚙️  Núcleo ${index + 1}: ${cpu.model}`);
});

console.log("🔢 Total de núcleos: " + cpus.length);

console.log("\n👤 USUÁRIO");

const user = os.userInfo();

console.log("🙍 Nome do usuário: " + user.username);
console.log("🏠 Pasta pessoal:   " + user.homedir);

console.log("\n🌐 REDE");


const interfaces = os.networkInterfaces();
let ipEncontrado = false;

for (const nomeInterface in interfaces) {
  for (const iface of interfaces[nomeInterface]) {
    if (iface.family === "IPv4" && !iface.internal) {
      console.log(`🌍 Interface ${nomeInterface}:`);
      console.log(`   📡 IP: ${iface.address}`);
      console.log(`   🆔 MAC: ${iface.mac}`);
      ipEncontrado = true;
    }
  }
}

if (!ipEncontrado) {
  console.log("❗ Nenhuma interface de rede com IP externo foi encontrada.");
}

console.log("\n⏳ TEMPO LIGADO");

const uptime = os.uptime();
const dias = Math.floor(uptime / 86400); 
const horas = Math.floor((uptime % 86400) / 3600);
const minutos = Math.floor((uptime % 3600) / 60);

console.log(`⏱️  Uptime: ${dias} dias ${horas}h ${minutos}min\n`);