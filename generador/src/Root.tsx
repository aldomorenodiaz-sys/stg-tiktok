import React from "react";
import { Composition, Folder } from "remotion";
import { VIDEOS } from "./videos";
import { LOTE_SEMANA } from "./lote-semana-51";

const TODOS = [...VIDEOS, ...LOTE_SEMANA];
import { VideoTikTok, duracionVideo } from "./VideoTikTok";

export const RemotionRoot: React.FC = () => (
  <>
    {(["tip", "sabias"] as const).map((cat) => (
      <Folder key={cat} name={cat === "tip" ? "Tips" : "Sabias-que"}>
        {TODOS.filter((v) => v.categoria === cat).map((v) => (
          <Composition
            key={v.id}
            id={v.id}
            component={VideoTikTok}
            durationInFrames={duracionVideo(v)}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{ video: v }}
          />
        ))}
      </Folder>
    ))}
  </>
);
