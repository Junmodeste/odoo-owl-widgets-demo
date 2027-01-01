/**
 * Graphique du tableau de bord, dessiné par Chart.js, la bibliothèque livrée
 * avec Odoo. Elle est lourde : loadBundle() ne la charge qu'à l'ouverture de
 * l'écran, pas au démarrage du client web.
 */
import { Component, onWillStart, useEffect, useRef } from "@odoo/owl";
import { loadBundle } from "@web/core/assets";
import { cookie } from "@web/core/browser/cookie";
import { getColor } from "@web/core/colors/colors";
import { _t } from "@web/core/l10n/translation";

export class TaskChart extends Component {
    static template = "odoo_owl_counter_widget.TaskChart";
    static props = { cards: Array };

    setup() {
        this.canvas = useRef("canvas");
        onWillStart(() => loadBundle("web.chartjs_lib"));
        // Relancé quand les données changent. La fonction renvoyée détruit
        // l'ancien graphique : Chart.js en refuse deux sur le même canvas.
        useEffect(
            () => {
                const chart = new Chart(this.canvas.el, this.getConfig());
                return () => chart.destroy();
            },
            () => [this.props.cards]
        );
    }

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
