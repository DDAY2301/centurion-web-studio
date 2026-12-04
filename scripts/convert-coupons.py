#!/usr/bin/env python3
"""
Coupon SVG to PNG/PDF conversion script.
Generates PNG at 1200x630 and PDF for each SVG in public/coupons/.
"""

import os
import sys
import subprocess
import tempfile
import shutil
from pathlib import Path

# Configuration
COUPONS_DIR = Path("public/coupons")
OUTPUT_DIR = Path("public/coupons/exported")
PNG_WIDTH = 1200
PNG_HEIGHT = 630

def check_inkscape():
    """Check if Inkscape is available."""
    result = shutil.which("inkscape")
    if result:
        return result
    # Try with inkscape13 or other variants
    for variant in ["inkscape13", "inkscape14", "inkscape-beta"]:
        if shutil.which(variant):
            return variant
    return None

def check_cairosvg():
    """Check if CairoSVG is available."""
    try:
        import cairosvg
        return cairosvg
    except ImportError:
        return None

def check_rsvg_convert():
    """Check if rsvg-convert is available (from librsvg)."""
    return shutil.which("rsvg-convert")

def convert_with_inkscape(svg_path, png_path, pdf_path):
    """Convert using Inkscape CLI."""
    inkscape = check_inkscape()
    if not inkscape:
        return False, "Inkscape not found"

    cmd = [
        inkscape,
        str(svg_path),
        "--export-type=png",
        f"--export-filename={png_path}",
        f"--export-width={PNG_WIDTH}",
        f"--export-height={PNG_HEIGHT}",
    ]

    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        return False, f"Inkscape PNG error: {result.stderr}"

    cmd = [
        inkscape,
        str(svg_path),
        "--export-type=pdf",
        f"--export-filename={pdf_path}",
    ]

    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        return False, f"Inkscape PDF error: {result.stderr}"

    return True, "Success"

def convert_with_cairosvg(svg_path, png_path, pdf_path):
    """Convert using CairoSVG."""
    cairosvg = check_cairosvg()
    if not cairosvg:
        return False, "CairoSVG not found"

    try:
        # Convert to PNG
        cairosvg.svg2png(
            url=str(svg_path),
            write_to=str(png_path),
            output_width=PNG_WIDTH,
            output_height=PNG_HEIGHT
        )

        # Convert to PDF
        cairosvg.svg2pdf(
            url=str(svg_path),
            write_to=str(pdf_path)
        )

        return True, "Success"
    except Exception as e:
        return False, str(e)

def convert_with_rsvg(svg_path, png_path, pdf_path):
    """Convert using rsvg-convert (librsvg)."""
    rsvg = check_rsvg_convert()
    if not rsvg:
        return False, "rsvg-convert not found"

    # Convert to PNG
    cmd = [
        rsvg,
        "-w", str(PNG_WIDTH),
        "-h", str(PNG_HEIGHT),
        "-o", str(png_path),
        str(svg_path)
    ]

    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        return False, f"rsvg-convert PNG error: {result.stderr}"

    # Convert to PDF
    cmd = [
        rsvg,
        "-o", str(pdf_path),
        str(svg_path)
    ]

    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        return False, f"rsvg-convert PDF error: {result.stderr}"

    return True, "Success"

def main():
    """Main conversion function."""
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    svg_files = list(COUPONS_DIR.glob("*.svg"))

    if not svg_files:
        print("No SVG files found in public/coupons/", file=sys.stderr)
        return 1

    converter = None
    converter_name = None

    # Determine available converter
    if check_inkscape():
        converter = convert_with_inkscape
        converter_name = "Inkscape"
    elif check_cairosvg():
        converter = convert_with_cairosvg
        converter_name = "CairoSVG"
    elif check_rsvg_convert():
        converter = convert_with_rsvg
        converter_name = "rsvg-convert"
    else:
        print("No SVG converter found. Install one of: inkscape, cairosvg, or librsvg", file=sys.stderr)
        return 1

    print(f"Using {converter_name} for conversion...")

    success_count = 0
    for svg_file in svg_files:
        base_name = svg_file.stem
        png_path = OUTPUT_DIR / f"{base_name}.png"
        pdf_path = OUTPUT_DIR / f"{base_name}.pdf"

        success, message = converter(svg_file, png_path, pdf_path)

        if success:
            # Verify files exist and are non-empty
            if png_path.stat().st_size > 0 and pdf_path.stat().st_size > 0:
                print(f"✓ Converted {base_name} to PNG and PDF")
                success_count += 1
            else:
                print(f"✗ Output files are empty: {base_name}", file=sys.stderr)
        else:
            print(f"✗ Failed to convert {base_name}: {message}", file=sys.stderr)

    # Verify all files were created
    expected_png = sum(1 for _ in COUPONS_DIR.glob("*.svg"))
    expected_pdf = expected_png

    png_files = list(OUTPUT_DIR.glob("*.png"))
    pdf_files = list(OUTPUT_DIR.glob("*.pdf"))

    print(f"\nOutput files: {len(png_files)} PNG, {len(pdf_files)} PDF")

    if len(png_files) != expected_png or len(pdf_files) != expected_pdf:
        print("Warning: Not all expected files were generated", file=sys.stderr)
        return 1

    print(f"Successfully converted {success_count}/{expected_png} coupons")
    return 0

if __name__ == "__main__":
    sys.exit(main())