import QtQuick
import qs.Commons as Commons
import qs.Ui

BarWidget {
  id: root
  moduleName: "io.github.elwoodradley.deadkeys"
  implicitWidth: button.implicitWidth
  implicitHeight: button.implicitHeight

  Commons.Translations { id: strings; directory: Qt.resolvedUrl("i18n") }

  WidgetButton {
    id: button
    anchors.fill: parent
    bar: root.bar
    hasVisualContent: true
    fixedWidth: barSize
    fixedHeight: barSize
    onTooltipHoveredChanged: {
      if (tooltipHovered && Commons.Style.duration(120) > 0) blink.restart()
    }

    Timer { id: blink; interval: Commons.Style.duration(120) }

    Canvas {
      id: face
      anchors.centerIn: parent
      width: Math.round(button.barSize * 0.86)
      height: Math.round(width * 10 / 13)
      scale: button.pressScale
      smooth: false
      readonly property bool blinking: blink.running
      onBlinkingChanged: requestPaint()
      onPaint: {
        const ctx = getContext("2d")
        ctx.clearRect(0, 0, width, height)
        const palette = {"#":"#100f29", g:"#70d68d", l:"#bcfd90", p:"#ff889e", w:"#fff4ce"}
        const rows = [
          "    #######  ",
          "  ##gggpppg# ",
          " #gllgggppgg#",
          " #glgggggggg#",
          blinking ? " #gggggggggg#" : " #gwwwggwwgg#",
          blinking ? " #g###gg##gg#" : " #gw#wgg#wgg#",
          blinking ? "#ggggggggggg#" : "#ggwwwggwwgg#",
          " #ggg####gg# ",
          "  #ggwgggg#  ",
          "   ##gg###   "
        ]
        for (let y = 0; y < rows.length; y++) {
          for (let x = 0; x < rows[y].length; x++) {
            const color = palette[rows[y][x]]
            if (!color) continue
            const left = Math.round(x * width / 13)
            const top = Math.round(y * height / 10)
            ctx.fillStyle = color
            ctx.fillRect(left, top, Math.round((x + 1) * width / 13) - left,
                         Math.round((y + 1) * height / 10) - top)
          }
        }
      }
    }
    tooltipText: strings.t("play")
    onPressed: root.bar.run('omarchy-launch-webapp "file://$HOME/.config/omarchy/plugins/io.github.elwoodradley.deadkeys/game/index.html"')
  }
}
