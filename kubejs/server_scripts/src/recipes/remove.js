//priority = 800

ServerEvents.recipes((event) => {
    let removal = removeBatch(event)

	global.DISABLED_ITEM.forEach((disabledItem) => {
		removal.remove({ output: disabledItem })
	})

	let workbench = [
		"supplementaries:lunch_basket",
		"immersiveengineering:dynamo",
		"immersiveengineering:drillhead_iron",
		"immersiveengineering:drillhead_steel",
		"immersiveengineering:circuit_table",
		"immersiveengineering:watermill",
		"immersiveengineering:windmill",
		"immersiveengineering:waterwheel_segment",
		"immersiveengineering:sample_drill",
		"immersiveengineering:thermoelectric_generator",
		"immersiveengineering:blueprint",
		"immersiveengineering:toolbox",
		"minecraft:cobweb",
		"charcoal_pit:copper_block",
		"immersiveengineering:crate",
		"create:schematicannon",
		"supplementaries:present",
		"supplementaries:planter",
		"supplementaries:sack",
		"supplementaries:cog_block",
		"supplementaries:spring_launcher",
		"supplementaries:bellows",
		"supplementaries:faucet",
		"supplementaries:bomb",
		"minecraft:green_dye",
        "minecraft:bread",
	]
	workbench.forEach((Item) => {
		removal.remove({ type: "minecraft:crafting_shaped", output: Item })
	})
	let shapeless = [
		"minecraft:ender_eye",
		"#forge:plates",
		"minecraft:rabbit_stew",
		"minecraft:wheat",
		"minecraft:mushroom_stew",
		"create:tree_fertilizer",
        "immersiveengineering:fertilizer",
	]

	let shaped = [
		"#elevatorid:elevators"
	]
	shaped.forEach((Item) => {
		removal.remove({ type: "minecraft:crafting_shaped", output: Item })
	})
	shapeless.forEach((Item) => {
		removal.remove({ type: "minecraft:crafting_shapeless", output: Item })
	})
	let smelting = [
		"minecraft:iron_ingot",
		"minecraft:iron_nugget",
		"minecraft:air"
	]
	smelting.forEach((Item) => {
		removal.remove({ type: "minecraft:blasting", output: Item })
		removal.remove({ output: Item, type: "create:splashing"})
		removal.remove({ output: Item, type: "minecraft:smelting"})
	})
	removal.remove({"id":"minecraft:brick"})

	let blueprint = [
		"immersiveengineering:circuit_board",
		"immersiveengineering:component_iron",
		"immersiveengineering:component_steel",
		"immersiveengineering:electron_tube",
		"immersiveengineering:graphite_electrode"
	]
	blueprint.forEach((Item) => {
		removal.remove({ type: "immersiveengineering:blueprint", output: Item })
	})

	let createMillingAndCrushing = [
		"minecraft:black_dye",
		"create:wheat_flour"
	]
	createMillingAndCrushing.forEach((Item) => {
		removal.remove({ type: "create:milling", output: Item })
		removal.remove({ type: "create:crushing", output: Item })
	})

	let recipesType = [
		"create:pressing"
	]
	recipesType.forEach((type) => {
		removal.remove({ type: type })
	})

	// Remove by Types
    removal.remove({ type: "stone_age:flint_workbench"})
	removal.remove({ type: "immersiveengineering:turn_and_copy", output: "immersiveengineering:radiator" })
	removal.remove({ type: "immersiveengineering:turn_and_copy", output: "immersiveengineering:rs_engineering" })
	removal.remove({ type: "immersiveengineering:hammer_crushing" })
	removal.remove({ type: "immersiveengineering:generated_list" })
	removal.remove({ type: "immersiveengineering:cloche" })
	removal.remove({ type: "minecraft:crafting_shapeless", input: "immersiveengineering:hammer" })
	removal.remove({ type: "create:splashing", input: "minecraft:gravel" })
	removal.remove({ type: "create:splashing", input: "minecraft:red_sand" })
	removal.remove({ input: "notreepunching:plant_string" })
	removal.remove({ mod: "theoneprobe" })
	removal.remove({ mod: "steampowered" })
	removal.remove({ type: "immersiveengineering:crusher", input: "#forge:ores" })
	removal.remove({ type: "immersiveengineering:arc_furnace", input: "#forge:ores" })
	removal.remove({ input: "minecraft:sugar_cane", output: "minecraft:paper" })
	removal.remove({ input: "immersiveengineering:dust_wood", output: "minecraft:paper" })
	removal.remove({ output: "#minecraft:planks" })
	removal.remove({ output: "create:chromatic_compound" })
	removal.remove({ type: "minecraft:blasting", output: "immersiveengineering:ingot_hop_graphite" })
	removal.remove({ type: "minecraft:smelting", output: "immersiveengineering:ingot_hop_graphite" })

	let recipeID = [
		"minecraft:bucket",
		"minecraft:white_wool_from_string",
		"immersiveengineering:crafting/nugget_copper_to_copper_ingot",
		"minecraft:campfire",
		"minecraft:copper_ingot_from_waxed_copper_block",
		"immersiveengineering:blastfurnace/steel",
        "immersiveindustry:crafting/refractory_kiln_brick",
        "minecraft:bone_meal",
        "create:milling/calcite",
        "create:milling/dripstone_block",
        "immersiveindustry:crafting/electrolyzer",
        "immersiveengineering:arcfurnace/raw_ore_aluminum",
        "immersiveengineering:arcfurnace/raw_block_aluminum",
        "immersiveindustry:crucible/steel",
        "charcoal_pit:ore_kiln_recipes/copper",
		"immersiveindustry:chemical",
		"immersiveengineering:refinery/resin",
		"immersiveengineering:refinery/acetaldehyde",
        "create:milling/gravel",
        // "stone_age:grass_lead",
        // "stone_age:dried_grass",
        // "stone_age:fishing_net_meshes",
        "create:milling/cactus",
        "create:milling/sugar",
        "minecraft:sugar_from_sugar_cane",
        "minecraft:sugar",
        "immersiveindustry:electrolyzer/aluminum",
        "create:mixing/brass_ingot",
        "immersiveengineering:alloysmelter/brass",
        "immersiveengineering:arcfurnace/alloy_brass",
        "create:cutting/andesite_alloy",
        "create:crafting/kinetics/linear_chassis",
        "create:crafting/kinetics/radial_chassis",
        "supplementaries:soap",
        "create:crafting/kinetics/whisk",
        "create:crafting/kinetics/encased_chain_drive",
        "minecraft:stone_bricks_from_stone_stonecutting",
        "minecraft:stone_brick_slab_from_stone_stonecutting",
        "minecraft:stone_brick_walls_from_stone_stonecutting",
        "minecraft:stone_brick_stairs_from_stone_stonecutting",
        "minecraft:chiseled_stone_bricks_stone_from_stonecutting",
        "create:splashing/wheat_flour",
        "create:mixing/dough_by_mixing",
        "charcoal_pit:sandy_bricks",
        "immersiveengineering:blastfurnace/steel_block",
        "immersiveengineering:crafting/lantern",
        "create:crafting/appliances/dough",
		"create:crafting/appliances/slime_ball",
		"create:copycat_step_from_ingots_zinc_stonecutting",
		"create:copycat_panel_from_ingots_zinc_stonecutting",
		"charcoal_pit:sandy_tuyere",
		"create:crafting/kinetics/white_seat"
	]
	recipeID.forEach((Item) => {
		removal.remove({ id: Item })
	})

	let removeOnly = [
		"storagedrawers:emerald_storage_upgrade",
		"storagedrawers:diamond_storage_upgrade",
		"storagedrawers:gold_storage_upgrade",
		"create:zinc_ingot",
		"create:copper_ingot",
		"#create:crushed_ores",
		"immersiveengineering:capacitor_lv",
		"immersiveengineering:capacitor_mv",
		"immersiveengineering:capacitor_hv",
		"immersiveengineering:dust_hop_graphite",
		"create:item_vault",
		'supplementaries:relayer',
		'supplementaries:turn_table',
		'supplementaries:pulley_block',
		'supplementaries:cog_block',
		'supplementaries:cannon',
		'supplementaries:wrench',
		'supplementaries:slingshot',
		'create:white_sail',
		'create:sail_frame'
	]
	removeOnly.forEach((removeItem) => {
		removal.remove({ output: removeItem })
	})

	let inputItem = [
        "minecraft:nether_quartz_ore",
        "stone_age:raw_bread",
	]
    inputItem.forEach((removeItem) => {
        removal.remove({ input : removeItem })
    })
    removal.flush()
})