/**
 * Graphique du tableau de bord, dessiné par Chart.js, la bibliothèque livrée
 * avec Odoo. Elle est lourde : loadBundle() ne la charge qu'à l'ouverture de
 * l'écran, pas au démarrage du client web.
 */
import { Component, t, useProps } from "@odoo/owl";
import { cookie } from "@web/core/browser/cookie";
import { getColor } from "@web/core/colors/colors";
import { _t } from "@web/core/l10n/translation";
import { useChart } from "@web/core/utils/chart_hook";

export class TaskChart extends Component {
    static template = "odoo_owl_counter_widget.TaskChart";
    props = useProps({ cards: t.array() });

    // Odoo 20 : useChart() appelle loadBundle(), dessine le graphique, le
    // redessine après chaque rendu et le détruit avec le composant.
    chart = useChart(() => this.getConfig());

    getConfig() {
        const { cards } = this.props;
        return {
            type: "bar",
            data: {
                labels: cards.map((card) => card.label),
                datasets: [
                    {
                        label: _t("Quantity"),
                        data: cards.map((card) => card.quantity),
                        // Couleur de la palette d'Odoo, adaptée au thème sombre.
                        backgroundColor: getColor(0, cookie.get("color_scheme"), "odoo"),
                        maxBarThickness: 80,
                    },
                ],
            },
            options: {
                animation: false,
                // Le graphique suit la taille de son conteneur (voir task_chart.xml).
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
            },
        };
    }
}
