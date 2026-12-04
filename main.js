import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

// 真空の誘電率 ε0 [F/m]
const EPSILON_0 = 8.854187817e-12;

async function main() {
  const rl = readline.createInterface({ input, output });

  try {
    const answer = await rl.question('閉曲面内部の総電荷 Q [C] を入力してください (例: 1e-6): ');
    const charge = parseFloat(answer);

    if (isNaN(charge)) {
      console.log('エラー: 有効な数値を入力してください。');
      return;
    }

    // ガウスの法則: Φ = Q / ε0
    const electricFlux = charge / EPSILON_0;

    console.log(`電束 Φ_E = ${electricFlux.toExponential(4)} [N·m²/C]`);
  } finally {
    rl.close();
  }
}

main();
