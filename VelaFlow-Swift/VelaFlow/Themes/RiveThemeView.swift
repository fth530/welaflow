// MARK: - Rive Integration for VelaFlow
//
// KURULUM (bir kez yapılır):
// Xcode → File → Add Package Dependencies
// URL: https://github.com/rive-app/rive-ios
// Min version: 6.0.0
//
// ANİMASYON İNDİRME:
// https://rive.app/community/files/
// İstediğin .riv dosyasını indir → Xcode'da VelaFlow target'ına sürükle
//
// ÖNERİLEN ANİMASYONLAR:
// • Hourglass     → "hourglass" (JcToon)      → rive.app/community/files/452-839-hourglass
// • Candle/Fire   → "fire_crackers"            → rive.app/community/files/6182-12027-fire-crackers
// • Timer         → "timer_ios" (pedroalpera)  → rive.app/community/files/5620-11030-timer-ios
// • Loading       → kendi temasına göre seç

import SwiftUI

// MARK: - Rive Paket Yüklüyse Aç (import RiveRuntime)
// Aşağıdaki kodu SADECE Rive paketini ekledikten sonra kullan.
// Şu an bu dosya derleme hatası vermemesi için placeholder olarak duruyor.

// ─────────────────────────────────────────────────
// ADIM 1 — Rive paketini ekledikten sonra bu satırı aç:
// import RiveRuntime
// ─────────────────────────────────────────────────

// MARK: - Evrensel Rive Tema Wrapper'ı
//
// Kullanım:
//   RiveThemeView(
//     fileName: "hourglass",          // .riv dosya adı (uzantısız)
//     stateMachine: "State Machine",  // Rive editöründeki state machine adı
//     progressInput: "progress"       // State machine'deki Double input adı
//   )
//
// Bu view, vm.progress değişimini otomatik Rive animasyonuna yansıtır.
//
// RIVE PAKETİ EKLENİNCE BU STRUCT'I KULLAN:
//
// struct RiveThemeView: View {
//     @EnvironmentObject var vm: TimerViewModel
//     let fileName: String
//     let stateMachine: String
//     let progressInput: String
//
//     @StateObject private var riveVM: RiveViewModel
//
//     init(fileName: String, stateMachine: String = "State Machine", progressInput: String = "progress") {
//         self.fileName = fileName
//         self.stateMachine = stateMachine
//         self.progressInput = progressInput
//         _riveVM = StateObject(wrappedValue: RiveViewModel(fileName: fileName, stateMachineName: stateMachine))
//     }
//
//     var body: some View {
//         riveVM.view()
//             .frame(maxWidth: .infinity, maxHeight: .infinity)
//             .onChange(of: vm.progress) { _, p in
//                 riveVM.setInput(progressInput, value: p)
//             }
//             .onChange(of: vm.isActive) { _, active in
//                 riveVM.setInput("isActive", value: active)
//             }
//             .onAppear {
//                 riveVM.setInput(progressInput, value: vm.progress)
//                 riveVM.setInput("isActive", value: vm.isActive)
//             }
//     }
// }

// MARK: - Hourglass Rive Teması
//
// rive.app/community/files/452-839-hourglass adresinden indir
// Dosyayı "hourglass.riv" olarak Xcode'a ekle
//
// RIVE PAKETİ EKLENİNCE BU STRUCT'I KULLAN:
//
// struct HourglassRiveView: View {
//     @EnvironmentObject var vm: TimerViewModel
//     @StateObject private var riveVM = RiveViewModel(
//         fileName: "hourglass",
//         stateMachineName: "State Machine"
//     )
//
//     var body: some View {
//         riveVM.view()
//             .frame(width: 220, height: 280)
//             .onChange(of: vm.progress) { _, p in
//                 riveVM.setInput("progress", value: Float(p))
//             }
//             .onAppear {
//                 riveVM.setInput("progress", value: Float(vm.progress))
//             }
//     }
// }

// MARK: - Candle Rive Teması
//
// rive.app/community/files/6182-12027-fire-crackers adresinden indir
// ya da "fire" araması yap
//
// RIVE PAKETİ EKLENİNCE BU STRUCT'I KULLAN:
//
// struct CandleRiveView: View {
//     @EnvironmentObject var vm: TimerViewModel
//     @StateObject private var riveVM = RiveViewModel(
//         fileName: "candle_fire",
//         stateMachineName: "State Machine"
//     )
//
//     var body: some View {
//         riveVM.view()
//             .frame(width: 200, height: 260)
//             .onChange(of: vm.isActive) { _, active in
//                 riveVM.setInput("isActive", value: active)
//             }
//             .onChange(of: vm.progress) { _, p in
//                 riveVM.setInput("melt", value: Float(1.0 - p))
//             }
//             .onAppear {
//                 riveVM.setInput("isActive", value: vm.isActive)
//                 riveVM.setInput("melt", value: Float(1.0 - vm.progress))
//             }
//     }
// }

// MARK: - ThemeRouter'a Ekleme
//
// Rive temayı aktifleştirmek için ThemeRouter.swift'te ilgili case'i değiştir:
//
// case .hourglass:  HourglassRiveView()   // Rive versiyonu
// case .candle:     CandleRiveView()      // Rive versiyonu
//
// Eğer .riv dosyası bulunamazsa orijinal view'lara geri dönebilirsin:
// case .hourglass:  HourglassView()       // Swift/Canvas versiyonu (mevcut)
