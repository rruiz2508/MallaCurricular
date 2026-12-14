"""El modo autónomo sirve el frontend con tipos que el navegador acepta."""

import importlib
import mimetypes

import app.main


def test_tipos_del_frontend_aunque_el_sistema_los_registre_mal() -> None:
    # Reproduce un Windows cuyo registro asocia .js y .css con texto plano.
    mimetypes.add_type("text/plain", ".js")
    mimetypes.add_type("text/plain", ".css")

    importlib.reload(app.main)

    assert mimetypes.guess_type("index.js")[0] == "text/javascript"
    assert mimetypes.guess_type("index.css")[0] == "text/css"
