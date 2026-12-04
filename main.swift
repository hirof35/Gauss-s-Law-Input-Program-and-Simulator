import Foundation

// 真空の誘電率 ε0 [F/m]
let epsilon0: Double = 8.854187817e-12

print("閉曲面内部の総電荷 Q [C] を入力してください (例: 1e-6): ", terminator: "")

// 標準入力から文字列を読み取り、Doubleに変換
if let input = readLine(), let charge = Double(input) {
    // ガウスの法則: Φ = Q / ε0
    let electricFlux = charge / epsilon0
    
    print(String(format: "電束 Φ_E = %.4e [N·m²/C]", electricFlux))
} else {
    print("エラー: 有効な数値を入力してください。")
}
