# SPDX-License-Identifier: Apache-2.0
"""The folder's own rules, checked: fifteen adapters, shared files identical, no qpu logic, one licence boundary."""

from __future__ import annotations

import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REPO = ROOT.parents[1]

PYTHON = {
    "Cirq": "cirq_qpu",
    "ReCirq": "recirq_qpu",
    "OpenFermion-Cirq": "openfermion_cirq_qpu",
    "qchack-2021-challenge": "qchack_2021_challenge_qpu",
    "unitary": "unitary_qpu",
    "Qualtran": "qualtran_qpu",
    "OpenFermion": "openfermion_qpu",
    "OpenFermion-FQE": "openfermion_fqe_qpu",
    "OpenFermion-Psi4": "openfermion_psi4_qpu",
    "OpenFermion-PySCF": "openfermion_pyscf_qpu",
    "TypedUnits": "typedunits_qpu",
    "chromobius": "chromobius_qpu",
}
CPP = ["Stim", "qsim", "tesseract-decoder"]
IMPORTS = {
    "Cirq": "cirq",
    "ReCirq": "cirq",
    "OpenFermion-Cirq": "cirq",
    "qchack-2021-challenge": "cirq",
    "unitary": "cirq",
    "Qualtran": "qualtran",
    "OpenFermion": "openfermion",
    "OpenFermion-FQE": "openfermion",
    "OpenFermion-Psi4": "openfermion",
    "OpenFermion-PySCF": "openfermion",
    "TypedUnits": "tunits",
    "chromobius": "stim",
}
FORBIDDEN = [
    '"gate"',
    "'gate'",
    "operations",
    "assert_proof_receipt",
    "quantumlib_metadata",
    "list_tools",
    "tools/list",
    "kQpuVersion",
]
SOURCE_SUFFIXES = {".py", ".cpp", ".hpp"}
SKIPPED_DIRS = {"__pycache__", "build"}
LICENCE_TAG = "SPDX-License-Identifier: Apache-2.0"


def files():
    return [p for p in ROOT.rglob("*") if p.is_file() and not SKIPPED_DIRS & set(p.relative_to(ROOT).parts)]


def sources():
    return [p for p in files() if p.suffix in SOURCE_SUFFIXES]


class Guard(unittest.TestCase):
    def test_all_fifteen_adapters_exist(self):
        names = list(PYTHON) + CPP
        self.assertEqual(len(names), 15)
        missing = [n for n in names if not (ROOT / n / "README.md").is_file()]
        self.assertEqual(missing, [])

    def assert_identical(self, paths):
        absent = [str(p.relative_to(ROOT)) for p in paths if not p.is_file()]
        self.assertEqual(absent, [])
        first = paths[0].read_bytes()
        differing = [str(p.relative_to(ROOT)) for p in paths[1:] if p.read_bytes() != first]
        self.assertEqual(differing, [])

    def test_shared_files_are_identical(self):
        self.assert_identical([ROOT / name / package / "transport.py" for name, package in PYTHON.items()])
        self.assert_identical([ROOT / name / "tests" / "_stub.py" for name in list(PYTHON) + CPP])
        self.assert_identical([ROOT / name / "include" / "qpu_transport.hpp" for name in CPP])
        self.assert_identical([ROOT / name / "src" / "qpu_transport.cpp" for name in CPP])

    def test_no_qpu_logic_in_sources(self):
        me = Path(__file__).resolve()
        found = [
            f"{p.relative_to(ROOT)}: {token}"
            for p in sources()
            if p.resolve() != me
            for token in FORBIDDEN
            if token in p.read_text(encoding="utf-8")
        ]
        self.assertEqual(found, [])

    def test_no_typescript_client(self):
        found = [
            str(p.relative_to(ROOT))
            for p in files()
            if p.suffix in {".ts", ".js"} or p.name in {"package.json", "tsconfig.json"}
        ]
        self.assertEqual(found, [])

    def test_every_source_carries_the_licence_tag(self):
        untagged = [
            str(p.relative_to(ROOT))
            for p in sources()
            if LICENCE_TAG not in "\n".join(p.read_text(encoding="utf-8").splitlines()[:3])
        ]
        self.assertEqual(untagged, [])

    def test_each_python_adapter_imports_its_library(self):
        wrong = []
        for name, package in PYTHON.items():
            adapter = ROOT / name / package / "adapter.py"
            lines = adapter.read_text(encoding="utf-8").splitlines() if adapter.is_file() else []
            if f"import {IMPORTS[name]}" not in lines:
                wrong.append(name)
        self.assertEqual(wrong, [])

    def test_licence_boundary_is_written(self):
        licence = (ROOT / "LICENSE").read_text(encoding="utf-8") if (ROOT / "LICENSE").is_file() else ""
        notice = (ROOT / "NOTICE").read_text(encoding="utf-8") if (ROOT / "NOTICE").is_file() else ""
        root_licence = (REPO / "LICENSE").read_text(encoding="utf-8")
        self.assertTrue(licence.lstrip().startswith("Apache License"))
        self.assertIn("CC-BY-NC-ND-4.0", notice)
        self.assertIn("Exception: the contents of the `adapters/quantumlib/` directory", root_licence)

    def test_notice_carries_commercial_and_psg_boundary(self):
        notice = (ROOT / "NOTICE").read_text(encoding="utf-8")
        self.assertIn("Apache License, Version 2.0", notice)
        self.assertIn("CC-BY-NC-ND-4.0", notice)
        self.assertIn("https://psg.bg/shop", notice)
        self.assertIn("THIRD_PARTY_NOTICES.md", notice)

    def test_unified_version_matches_qpu_core(self):
        pkg_version = json.loads((REPO / "package.json").read_text(encoding="utf-8"))["version"]
        citation = (REPO / "CITATION.cff").read_text(encoding="utf-8")
        cff_match = re.search(r'^version:\s*"?([^"\s]+)"?\s*$', citation, re.MULTILINE)
        self.assertIsNotNone(cff_match)
        self.assertEqual(cff_match.group(1), pkg_version)
        zenodo_version = json.loads((REPO / ".zenodo.json").read_text(encoding="utf-8"))["version"]
        self.assertEqual(zenodo_version, pkg_version)
        for name in PYTHON:
            pyproject = (ROOT / name / "pyproject.toml").read_text(encoding="utf-8")
            m = re.search(r'^version\s*=\s*"([^"]+)"\s*$', pyproject, re.MULTILINE)
            self.assertIsNotNone(m, name)
            self.assertEqual(m.group(1), pkg_version, name)
        for name in CPP:
            cmake = (ROOT / name / "CMakeLists.txt").read_text(encoding="utf-8")
            m = re.search(r'project\([^)]*\bVERSION\s+([0-9]+\.[0-9]+\.[0-9]+)', cmake)
            self.assertIsNotNone(m, name)
            self.assertEqual(m.group(1), pkg_version, name)


if __name__ == "__main__":
    unittest.main()
