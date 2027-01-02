import { describe, expect, test } from "@odoo/hoot";
import { waitFor } from "@odoo/hoot-dom";
import {
    contains,
    defineModels,
    fields,
    models,
    mountView,
    patchWithCleanup,
    webModels,
} from "@web/../tests/web_test_helpers";
import { CopyListController } from "@odoo_owl_counter_widget/copy_list/copy_list_view";

// Sur téléphone, les listes n'ont pas de cases à cocher.
describe.current.tags("desktop");

class Task extends models.Model {
    _name = "owl.demo.task";

    name = fields.Char();
    quantity = fields.Integer();
    message = fields.Char();
    state = fields.Selection({
        selection: [
            ["draft", "Draft"],
            ["done", "Done"],
        ],
    });

    _records = [
        { id: 1, name: "Quotation", quantity: 1500, state: "draft", message: "Hidden" },
        { id: 2, name: "Order", quantity: 2, state: "draft", message: "Hidden" },
        { id: 3, name: "Two\tparts", quantity: 3, state: "done", message: "Hidden" },
    ];
}

// La liste vérifie le droit d'export de l'utilisateur : res.users est nécessaire.
const { ResCompany, ResPartner, ResUsers } = webModels;
defineModels([Task, ResCompany, ResPartner, ResUsers]);

const mountList = (attributes = "") =>
    mountView({
        resModel: "owl.demo.task",
        type: "list",
        arch: `
            <list js_class="owl_demo_copy_list" ${attributes}>
                <field name="name"/>
                <field name="quantity"/>
                <field name="message" optional="hide"/>
                <field name="message" column_invisible="1"/>
                <field name="state"/>
            </list>`,
    });

const selectRow = (index) =>
    contains(`.o_data_row:eq(${index}) .o_list_record_selector input`).click();

test("copy list: copies the selected rows as displayed", async () => {
    patchWithCleanup(navigator.clipboard, {
        writeText: async (text) => expect.step(text),
    });
    await mountList();
    expect(".o_list_button_add").toHaveCount(1);
    expect(".o_copy_rows").toHaveCount(0);

    await selectRow(0);
    await selectRow(2);
    await contains(".o_copy_rows").click();
    expect.verifySteps(["Quotation\t1,500\tDraft\nTwo parts\t3\tDone"]);
    await waitFor(".o_notification:contains('Rows copied: 2')");
});

test("copy list: warns when the browser refuses the clipboard", async () => {
    patchWithCleanup(navigator.clipboard, {
        writeText: async () => {
            throw new Error("NotAllowedError");
        },
    });
    await mountList();
    await selectRow(0);
    await contains(".o_copy_rows").click();
    await waitFor(".o_notification:contains('The browser refused the copy')");
    expect(".o_notification").toHaveCount(1);
});

test("copy list: a formatting error is not reported as a browser refusal", async () => {
    expect.errors(1);
    patchWithCleanup(CopyListController.prototype, {
        getSelectionText() {
            throw new Error("Broken value");
        },
    });
    await mountList();
    await selectRow(0);
    await contains(".o_copy_rows").click();
    await expect.waitForErrors(["Broken value"]);
    expect(".o_notification").toHaveCount(0);
});

test("copy list: no button when rows of other pages are selected too", async () => {
    await mountList(`limit="2"`);
    await contains("thead .o_list_record_selector input").click();
    expect(".o_copy_rows").toHaveCount(1);
    await contains(".o_select_domain, .o_list_select_domain").click();
    expect(".o_copy_rows").toHaveCount(0);
});
