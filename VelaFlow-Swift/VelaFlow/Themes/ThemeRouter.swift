import SwiftUI

struct ThemeRouter: View {
    @EnvironmentObject var vm: TimerViewModel

    var body: some View {
        Group {
            switch vm.currentTheme {
            case .candle:       CandleView()
            case .hourglass:    HourglassView()
            case .origami:      OrigamiView()
            case .tree:         TreeView()
            case .lava:         LavaView()
            case .vinyl:        VinylView()
            case .bomb:         BombView()
            case .blackhole:    BlackHoleView()
            case .gears:        GearsView()
            case .space:        SpaceView()
            case .battery:      BatteryView()
            case .blocks:       BlocksView()
            case .construction: ConstructionView()
            case .icecube:      IceCubeView()
            case .volcano:      VolcanoView()
            case .jellyfish:    JellyfishView()
            case .potion:       PotionView()
            case .cyberpunk:    CyberpunkView()
            case .prism:        PrismView()
            case .rubik:        RubikView()
            case .zen:          ZenView()
            case .maze:         MazeView()
            case .aurora:       AuroraView()
            case .fireflies:    FirefliesView()
            case .dna:          DNAView()
            }
        }
        .environmentObject(vm)
        .transition(.opacity.combined(with: .scale(scale: 0.92)))
        .animation(.easeInOut(duration: 0.4), value: vm.currentTheme)
        .id(vm.currentTheme)
    }
}
