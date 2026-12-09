import type { Handle } from "remix/component";
import { css } from "remix/component";

import { AppLayout } from "../../ui/app-layout.tsx";
import { PageHeader } from "../../ui/primitives.tsx";
import { color } from "../../ui/theme.ts";
import { Document } from "../document.tsx";
import type { Album } from "./data.ts";

export function AlbumPage(handle: Handle<{ album: Album }>) {
  return () => {
    let { album } = handle.props;
    return (
      <Document title={`${album.title} - Albums`}>
        <AppLayout>
          <PageHeader title={album.title} />
          <p mix={css({ color: color.textMuted })}>
            {album.artist} ({album.year})
          </p>
        </AppLayout>
      </Document>
    );
  };
}