package main

import (
	"fmt"
	"math"
)

func main() {
	// 真空の誘電率 ε0 [F/m]
	epsilon0 := 8.854187817 * math.Pow10(-12)

	var charge float64
	fmt.Print("閉曲面内部の総電荷 Q [C] を入力してください (例: 1e-6): ")
	
	// 標準入力から数値を読み取る
	_, err := fmt.Scan(&charge)
	if err != nil {
		fmt.Println("エラー: 有効な数値を入力してください。")
		return
	}

	// ガウスの法則: Φ = Q / ε0
	electricFlux := charge / epsilon0

	fmt.Printf("電束 Φ_E = %.4e [N·m²/C]\n", electricFlux)
}
