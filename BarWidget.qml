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
    text: "󰊠"
    tooltipText: strings.t("play")
    onPressed: root.bar.run('omarchy-launch-webapp "file://$HOME/.config/omarchy/plugins/io.github.elwoodradley.deadkeys/game/index.html"')
  }
}
