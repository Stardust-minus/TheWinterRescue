JEIEvents.information((event) => {
    event.addItem("frostedheart:energy_core", [Text.translate("info.jei.the_winter_rescue.energy_core")])

    global.DISABLED_ITEM.forEach((item) => {
        if (!Item.of(item).isEmpty()) {
            event.addItem(item, [Text.translate("info.jei.the_winter_rescue.disabled")])
        }
    })
})
