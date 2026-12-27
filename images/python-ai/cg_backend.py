"""plt.show()를 부르면 그래프를 PNG로 저장해 화면으로 넘기는 matplotlib 백엔드."""
from matplotlib import pyplot as plt
from matplotlib.backend_bases import Gcf
from matplotlib.backends.backend_agg import FigureCanvasAgg, FigureManagerBase

FigureCanvas = FigureCanvasAgg
FigureManager = FigureManagerBase


def show(*args, **kwargs):
    import cg_output

    for manager in Gcf.get_all_fig_managers():
        manager.canvas.figure.savefig(cg_output.next_path("png"))
    plt.close("all")
