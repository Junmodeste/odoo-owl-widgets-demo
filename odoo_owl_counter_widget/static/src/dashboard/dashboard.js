/**
 * Tableau de bord : une action client, c'est-à-dire un écran entier écrit en Owl.
 *
 * L'enregistrement ir.actions.client (voir owl_demo_task_views.xml) porte un
 * « tag » ; Odoo cherche ce tag dans le registre `actions` et monte le composant.
 */
import { Component, onWillStart, useState } from "@odoo/owl";
import { _t } from "@web/core/l10n/translation";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";
import { Layout } from "@web/search/layout";
import { standardActionServiceProps } from "@web/webclient/actions/action_service";
import { DEFAULT_COLORS } from "../status_badge_field/status_badge_field";
import { TaskChart } from "./task_chart";

export class OwlDemoDashboard extends Component {
    static template = "odoo_owl_counter_widget.Dashboard";
    static components = { Layout, TaskChart };
    static props = { ...standardActionServiceProps };

    setup() {
        this.orm = useService("orm");
        this.action = useService("action");
        this.colors = DEFAULT_COLORS;
        this.state = useState({ cards: [] });
        // Le premier affichage attend la fin du chargement.
        onWillStart(() => this.load());
    }

    /** Un seul appel au serveur pour toutes les cartes. */
    async load() {
        this.state.cards = await this.orm.call("owl.demo.task", "get_dashboard_data", []);
    }

    /** Ouvre la liste filtrée ; le fil d'Ariane ramène au tableau de bord. */
    openTasks(card) {
        return this.action.doAction({
            type: "ir.actions.act_window",
            name: _t("Tasks: %s", card.label),
            res_model: "owl.demo.task",
            views: [
                [false, "list"],
                [false, "form"],
            ],
            domain: [["state", "=", card.state]],
        });
    }
}

registry.category("actions").add("odoo_owl_counter_widget.dashboard", OwlDemoDashboard);
