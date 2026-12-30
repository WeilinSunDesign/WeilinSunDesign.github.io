import type { CaseStudyContent, Block, Section } from "./types";

function createFamily(zh: boolean): CaseStudyContent {
  const t = (en: string, cn: string) => zh ? cn : en;
  const picture = (name: string, en: string, cn: string) => ({
    src: `family/${name}.webp`, caption: t(en, cn),
  });
  const section = (id: string, heading: string, blocks: Block[]): Section =>
    ({ id, heading, navLabel: heading, blocks });

  return {
    title: t("The Family", "The Family · 榫卯亲子家具"),
    heroBackground: "family/detail.webp",
    heroTags: [t("Furniture Design", "家具设计"), t("Mortise and Tenon", "榫卯结构"), t("Model Making", "模型制作")],
    intro: [
      { label: t("Project", "项目"), value: t("Modular furniture for a parent and child", "可分合的亲子桌椅") },
      { label: t("Year", "年份"), value: "2021" },
      { label: t("Role", "角色"), value: t("Individual project", "个人项目") },
    ],
    sections: [
      section("s-family", t("01 — Sitting together", "01 — 并肩而坐"), [
        { type: "paragraph-key", text: t(
          "How close should a parent sit when a child is working? I designed two chairs and a set of nesting tables so that either person can change the distance between them.",
          "孩子写作业时，家长坐多近才合适？我设计了两把椅子和一组可嵌套的桌子，让大人和孩子都能调整彼此的距离。") },
        { type: "image", ...picture("together", "A parent and child share a work surface at different seat heights.", "一高一低的座椅，让大人和孩子可以共用一张桌面。") },
      ]),
      section("s-models", t("02 — From sketches to models", "02 — 从草图到模型"), [
        { type: "paragraph", text: t(
          "My research into family expectations in China led me to a tension between support and pressure. Sitting beside a child can make it easy to help. Leaning over the same page can also feel like supervision.",
          "在研究中国家庭对孩子的期待时，我注意到，陪伴和压力有时只隔着很小的距离。坐在孩子身边，随时可以搭把手。可当大人俯身看着同一页作业，孩子也可能觉得自己正被监督。") },
        { type: "image-row", images: [
          picture("sketches", "Studies of curved backs and overlapping tables", "椅背曲线与桌面叠合方式的草图"),
          picture("models", "Scale models in paired and open positions", "对比聚拢和分开状态的比例模型"),
        ] },
        { type: "paragraph", text: t(
          "I borrowed the idea of a tangram for the tables. In the models I moved the triangular pieces in and out, looking for arrangements that gave each person a separate edge to work at.",
          "我从七巧板得到启发，在模型上反复移动三角形桌面，试着拼出一张完整的桌子，也让两个人各自有一边可以独立使用。") },
      ]),
      section("s-form", t("03 — Two chairs, five tables", "03 — 两把椅子，五张桌子"), [
        { type: "paragraph", text: t(
          "I drew the chair backs as a pair. From the front, the rails trace an S. Turn the chairs towards each other and the two arcs close into a circle when viewed from above.",
          "我把两把椅子的靠背放在一起画。从正面看，两条曲线连成一个 S 形。将椅子相向摆放，从上方看，两段圆弧又合成一个圆。") },
        { type: "image", ...picture("chairs", "Front and overhead views of the two chairs", "两把椅子的正视图与俯视图") },
        { type: "paragraph", text: t(
          "Four smaller tables tuck beneath a square top. Pulled out and rotated, their angled edges create new places to sit around the perimeter.",
          "方桌下收着四张小桌。把小桌拉出、旋转，沿着斜边就能多出新的座位。") },
        { type: "image", ...picture("tables", "Table layouts and individual dimensions", "桌面拼合方式与单件尺寸") },
      ]),
      section("s-joinery", t("04 — Joining the curves", "04 — 弧线如何相接"), [
        { type: "paragraph", text: t(
          "The long curve of the backrest is made up of shorter sections. I drew the mortise and tenon connections at each break to see how the pieces could meet while keeping the outer profile continuous.",
          "椅背的长弧线由几段短弧拼成。我把每个接点拆开来画，推敲榫头和卯眼如何咬合，让拼接后的外轮廓保持连贯。") },
        { type: "image-row", images: [
          picture("rail", "Exploded view of the curved rail joint", "弧形靠背的榫卯分解图"),
          picture("joints", "Connections at the back, seat and legs", "椅背、座面与椅腿的连接位置"),
        ] },
        { type: "image-row", images: [
          picture("cover", "Nested arrangement", "桌椅收拢"),
          picture("apart", "Separate work surfaces", "桌面分开使用"),
        ] },
      ]),
    ],
  };
}

export const family = createFamily(false);
export const familyZh = createFamily(true);
