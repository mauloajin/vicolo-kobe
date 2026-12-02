import "./google-name.css";
import "./globals.css";
const originalMetadata = {"title": "VICOLO｜神戸・元町 下山手通・店舗案内", "description": "神戸・元町のVICOLOは、自家製パスタや肉料理をワインとともに楽しむイタリアン。9席のカウンターで、その日の一皿を。平日ランチは前日までの予約制で、土日祝は昼からの営業もあります。", "alternates": {"canonical": "https://vicolo-kobe.vercel.app/"}, "robots": {"index": true, "follow": true}, "openGraph": {"title": "VICOLO｜神戸・元町 下山手通", "description": "神戸・元町のVICOLOは、自家製パスタや肉料理をワインとともに楽しむイタリアン。9席のカウンターで、その日の一皿を。平日ランチは前日までの予約制で、土日祝は昼からの営業もあります。", "url": "https://vicolo-kobe.vercel.app/", "locale": "ja_JP", "type": "website", "images": ["https://vicolo-kobe.vercel.app/images/refresh-hero.jpg"]}, "twitter": {"card": "summary_large_image", "title": "VICOLO", "description": "神戸・元町のVICOLOは、自家製パスタや肉料理をワインとともに楽しむイタリアン。9席のカウンターで、その日の一皿を。平日ランチは前日までの予約制で、土日祝は昼からの営業もあります。"}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"VICOLO｜神戸 イタリアンとワイン", openGraph:{...originalMetadata.openGraph,title:"VICOLO｜神戸 イタリアンとワイン"},twitter:{...originalMetadata.twitter,title:"VICOLO｜神戸 イタリアンとワイン"}};
