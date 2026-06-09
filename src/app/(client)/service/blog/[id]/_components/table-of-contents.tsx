import { List } from "lucide-react";

interface TOCItem {
  id: string;
  text: string;
}

interface TableOfContentsProps {
  items: TOCItem[];
}

export const TableOfContents = ({ items }: TableOfContentsProps) => {
  return (
    <div className="hidden lg:block lg:col-span-3 sticky top-24 space-y-4 bg-card border p-4 rounded-2xl shadow-sm">
      <div className="flex items-center gap-2 font-bold text-sm text-foreground border-b pb-2 border-border/60">
        <List className="h-4 w-4 text-primary" />
        <span>Mục lục bài viết</span>
      </div>
      <nav className="flex flex-col space-y-2">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`} // Thêm href để anchor link hoạt động nhảy đến đoạn chữ
            className="text-xs text-muted-foreground hover:text-primary hover:underline transition-colors leading-relaxed cursor-pointer">
            {item.text}
          </a>
        ))}
      </nav>
    </div>
  );
};
