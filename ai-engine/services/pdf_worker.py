"""Bound extraction separately from the web process. No network or file inputs."""

import sys

if __name__ == "__main__":
    if sys.platform.startswith("linux"):
        import resource

        resource.setrlimit(resource.RLIMIT_AS, (384 * 1024**2, 384 * 1024**2))
        resource.setrlimit(resource.RLIMIT_CPU, (6, 7))
    import io
    from pypdf import PdfReader

    try:
        pdf = PdfReader(io.BytesIO(sys.stdin.buffer.read(4 * 1024**2 + 1)))
        if pdf.is_encrypted or len(pdf.pages) > 12:
            raise ValueError
        chunks = []
        for page in pdf.pages:
            chunks.append(page.extract_text() or "")
            if sum(map(len, chunks)) > 60000:
                raise ValueError
        sys.stdout.buffer.write("\n".join(chunks).encode("utf-8"))
    except Exception:
        sys.exit(1)
