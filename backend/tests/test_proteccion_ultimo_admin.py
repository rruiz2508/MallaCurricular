"""Protecciones que no deben probarse quitando roles de cuentas reales."""

from types import SimpleNamespace
from unittest.mock import AsyncMock
from uuid import uuid4

import pytest
from fastapi import HTTPException

from app.api.v1 import usuarios


@pytest.mark.asyncio
@pytest.mark.parametrize("payload", [{"activo": False}, {"roles": []}])
async def test_last_admin_cannot_be_removed(monkeypatch, payload):
    target = uuid4()
    before = SimpleNamespace(activo=True, roles=[SimpleNamespace(nombre="administrador")])
    monkeypatch.setattr(usuarios, "_obtener", AsyncMock(return_value=before))
    monkeypatch.setattr(usuarios, "_quedan_administradores", AsyncMock(return_value=False))
    monkeypatch.setattr(usuarios, "_validar_roles", AsyncMock(return_value=[]))
    conn = SimpleNamespace(execute=AsyncMock(return_value=[]))
    with pytest.raises(HTTPException) as e:
        await usuarios.actualizar(
            target, usuarios.UsuarioUpdate(**payload), conn, SimpleNamespace(id=uuid4())
        )
    assert e.value.status_code == 409
    assert "al menos un administrador" in e.value.detail
    # Las consultas de roles están permitidas; ninguna escritura debe ejecutarse.
    for call in conn.execute.await_args_list:
        assert str(call.args[0]).lstrip().lower().startswith("select")
