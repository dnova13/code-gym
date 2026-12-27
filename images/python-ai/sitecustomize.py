import builtins


def _display(*objects):
    import cg_output

    cg_output.display(*objects)


builtins.display = _display
