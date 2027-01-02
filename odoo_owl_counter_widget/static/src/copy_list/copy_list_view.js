/**
 * Vue liste avec un bouton « Copier » : les lignes cochées vont dans le
 * presse-papiers, prêtes à coller dans un tableur ou un message.
 *
 * Une vue Odoo est un objet rangé dans le registre `views`. On copie celui de la
 * liste et on remplace seulement le contrôleur et le template des boutons.
 *
 * Usage : <list js_class="owl_demo_copy_list">
 *
 * Pour un bouton qui appelle seulement le serveur, aucun JavaScript n'est
 * nécessaire : <header><button name="..." type="object"/></header> dans la liste.
 */
import { _t } from "@web/core/l10n/translation";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";
import { ListController } from "@web/views/list/list_controller";
import { listView } from "@web/views/list/list_view";
import { getFormattedValue } from "@web/views/utils";

export class CopyListController extends ListController {
    setup() {
        super.setup();
        this.notification = useService("notification");
    }

    /** Une ligne par enregistrement, colonnes visibles séparées par une tabulation. */
    getSelectionText() {
        const columns = this.archInfo.columns.filter(
            (column) =>
                column.type === "field" &&
                (!column.optional || this.optionalActiveFields[column.name]) &&
                !this.evalViewModifier(column.column_invisible)
        );
        return this.model.root.selection
            .map((record) =>
                columns
                    // Valeur telle qu'affichée : libellé traduit, nombre au format de la langue.
                    // Limite : pour un booléen, Odoo renvoie ici du HTML.
                    .map((column) => String(getFormattedValue(record, column.name, column)))
                    .map((value) => value.replace(/[\t\r\n]+/g, " "))
                    .join("\t")
            )
            .join("\n");
    }

    async copySelection() {
        const count = this.model.root.selection.length;
        // Hors du try : une erreur de mise en forme n'est pas un refus du navigateur.
        const text = this.getSelectionText();
        try {
            // Le navigateur ne donne le presse-papiers qu'en https (ou sur localhost).
            await navigator.clipboard.writeText(text);
        } catch {
            this.notification.add(
                _t("The browser refused the copy. Open Odoo with an https address."),
                { type: "danger" }
            );
            return;
        }
        this.notification.add(_t("Rows copied: %s", count), { type: "success" });
    }
}

export const copyListView = {
    ...listView,
    Controller: CopyListController,
    buttonTemplate: "odoo_owl_counter_widget.CopyListButtons",
};

registry.category("views").add("owl_demo_copy_list", copyListView);
