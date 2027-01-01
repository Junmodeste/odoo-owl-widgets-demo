import { expect, test } from "@odoo/hoot";
import { queryOne } from "@odoo/hoot-dom";
import {
    contains,
    defineModels,
    fields,
    getService,
    models,
    mountWithCleanup,
    onRpc,
    preloadBundle,
    webModels,
} from "@web/../tests/web_test_helpers";
import { WebClient } from "@web/webclient/webclient";

class Task extends models.Model {
    _name = "owl.demo.task";

    name = fields.Char();
    state = fields.Selection({
        selection: [
            ["draft", "Draft"],
            ["done", "Done"],
        ],
    });

    _records = [
        { id: 1, name: "Quotation", state: "draft" },
        { id: 2, name: "Invoice", state: "done" },
    ];
    _views = {
        list: `<list><field name="name"/></list>`,
        form: `<form><field name="name"/></form>`,
        search: `<search/>`,
    };
}

const { ResCompany, ResPartner, ResUsers } = webModels;
defineModels([Task, ResCompany, ResPartner, ResUsers]);
// Chart.js est chargé avant les tests : pas d'attente du réseau pendant un test.
preloadBundle("web.chartjs_lib");

const getChart = () => Chart.getChart(queryOne(".o_dashboard_chart canvas"));

test("dashboard: one card per state, refresh, open the filtered list and come back", async () => {
    let count = 1;
    onRpc("owl.demo.task", "get_dashboard_data", () => {
        expect.step("get_dashboard_data");
        return [
            { state: "draft", label: "Draft", count: count++, quantity: 4 * count },
            { state: "done", label: "Done", count: 1, quantity: 3 },
        ];
    });
    await mountWithCleanup(WebClient);
    await getService("action").doAction({
        type: "ir.actions.client",
        tag: "odoo_owl_counter_widget.dashboard",
        name: "Dashboard",
    });
    expect.verifySteps(["get_dashboard_data"]);
    expect(".o_dashboard_card").toHaveCount(2);
    expect(".o_dashboard_card[data-state=draft] .o_dashboard_count").toHaveText("1");
    expect(".o_dashboard_card[data-state=done] .badge").toHaveClass("text-bg-success");
    expect(getChart().data.labels).toEqual(["Draft", "Done"]);
    expect(getChart().data.datasets[0].data).toEqual([8, 3]);

    await contains(".o_dashboard_refresh").click();
    expect.verifySteps(["get_dashboard_data"]);
    expect(".o_dashboard_card[data-state=draft] .o_dashboard_count").toHaveText("2");
    expect(getChart().data.datasets[0].data).toEqual([12, 3]);
    expect(Object.keys(Chart.instances)).toHaveLength(1);

    await contains(".o_dashboard_card[data-state=done]").click();
    expect(".o_data_row").toHaveCount(1);
    expect(".o_data_row .o_data_cell").toHaveText("Invoice");
    // Le graphique est détruit avec l'écran, sinon la mémoire se remplit à chaque visite.
    expect(Object.keys(Chart.instances)).toHaveLength(0);

    await contains(".o_breadcrumb .breadcrumb-item a, .o_back_button").click();
    expect(".o_dashboard_card").toHaveCount(2);
    expect.verifySteps(["get_dashboard_data"]);
});
