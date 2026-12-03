extends SceneTree
## Universal screenshot (needs a window, NOT --headless):
##   $G --path . -s PATH/shot.gd -- scene=res://x.tscn out=a.png [frames=30] [cam=px,py,pz,tx,ty,tz] [fov=70] [size=1280x720]
## Loads the scene, optionally drops a free Camera3D, waits `frames` frames, saves the PNG, quits.

func _initialize() -> void:
	var args := {}
	for a in OS.get_cmdline_user_args():
		if "=" in a:
			args[a.get_slice("=", 0)] = a.get_slice("=", 1)
	var packed := load(args.get("scene", "")) as PackedScene
	if packed == null:
		push_error("shot.gd: scene= missing or not loadable")
		quit(2)
		return
	if args.has("size"):
		var wh: PackedStringArray = args["size"].split("x")
		root.size = Vector2i(int(wh[0]), int(wh[1]))
	root.add_child(packed.instantiate())
	if args.has("cam"):
		var v: PackedStringArray = args["cam"].split(",")
		var cam := Camera3D.new()
		cam.fov = float(args.get("fov", 70.0))
		root.add_child(cam)
		cam.global_position = Vector3(float(v[0]), float(v[1]), float(v[2]))
		cam.look_at(Vector3(float(v[3]), float(v[4]), float(v[5])))
		cam.make_current()
	_run(int(args.get("frames", 30)), args.get("out", "shot.png"))


func _run(frames: int, out: String) -> void:
	for i in frames:
		await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	img.save_png(out)
	print("[shot] saved ", out, " ", img.get_size())
	quit()
