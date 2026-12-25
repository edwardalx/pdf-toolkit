import re
from pathlib import PurePosixPath


def output_filename(requested: str, original: str, extension: str, *, merged: bool = False) -> str:
    """Return a readable download name with a fixed output extension."""
    original_stem = PurePosixPath(original.replace('\\', '/')).stem or 'document'
    name = requested.strip()
    if name:
        if name.lower().endswith(extension.lower()):
            name = name[:-len(extension)]
    else:
        name = original_stem + ('-merged' if merged else '')
    name = re.sub(r'[\\/:*?"<>|\x00-\x1f\x7f]', '_', name).strip(' .')[:150].rstrip(' .')
    return f"{name or 'document'}{extension}"
