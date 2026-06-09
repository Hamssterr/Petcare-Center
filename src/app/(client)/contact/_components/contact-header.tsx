import {
  Mail,
  MessageCircle,
  MessageCircleCheck,
  MessageSquareCheck,
  Phone,
} from "lucide-react";

export const ContactHeader = () => {
  return (
    <div className="flex flex-col space-y-6 items-center w-full ">
      <div className="flex flex-col items-center w-full">
        <h4 className="font-extrabold text-3xl text-primary ">
          Liên hệ thú ý Ngân Phát
        </h4>
        <p className="text-center text-muted-foreground/80">
          Ngân Phát luôn sẳn sàng hỗ trợ bạn và Boss Yêu!
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
        {/* Hotline */}
        <div className="bg-card border flex flex-col items-center text-center p-3 space-y-3 rounded-xl hover:bg-primary/10 hover:text-primary hover:scale-105 transition-all duration-300 cursor-pointer">
          <div className="bg-primary/10 p-3 border rounded-full text-primary">
            <Phone className="h-6 w-6" />
          </div>
          <p className="font-bold text-muted-foreground">Hotline</p>
          <p className="font-medium text-primary">0123456789</p>
          <p className="text-muted-foreground/50 text-xs">
            Thời gian mở cửa: <span>7:00 - 20:00</span>
          </p>
        </div>
        {/* Email */}
        <div className="bg-card border flex flex-col items-center text-center p-3 space-y-3 rounded-xl hover:bg-yellow-500/10 hover:text-primary hover:scale-105 transition-all duration-300 cursor-pointer">
          <div className="bg-yellow-200/10 p-3 border rounded-full text-yellow-500">
            <Mail className="h-6 w-6" />
          </div>
          <p className="font-bold text-muted-foreground">Email</p>
          <p className="font-medium text-primary">nganphat@example.com</p>
          <p className="text-muted-foreground/50 text-xs">Phản hồi trong 24h</p>
        </div>
        {/* Zalo */}
        <div className="bg-card border flex flex-col items-center text-center p-3 space-y-3 rounded-xl hover:bg-blue-200/50 hover:text-primary hover:scale-105 transition-all duration-300 cursor-pointer">
          <div className="bg-blue-300/50 p-3 border rounded-full text-blue-500">
            <MessageCircle className="h-6 w-6" />
          </div>
          <p className="font-bold text-muted-foreground">Zalo</p>
          <p className="font-medium text-primary">Thú y Ngân Phát</p>
          <p className="text-muted-foreground/50 text-xs">Chat trực tiếp</p>
        </div>
        {/* Facebook */}
        <div className="bg-card border flex flex-col items-center text-center p-3 space-y-3 rounded-xl hover:bg-purple-400/10 hover:text-primary hover:scale-105 transition-all duration-300 cursor-pointer">
          <div className="bg-purple-300/50 p-3 border rounded-full text-purple-500">
            <MessageSquareCheck className="h-6 w-6" />
          </div>
          <p className="font-bold text-muted-foreground">Facebook</p>
          <p className="font-medium text-primary">Thú y Ngân Phát</p>
          <p className="text-muted-foreground/50 text-xs">
            Inbox bất cứ lúc nào
          </p>
        </div>
      </div>
    </div>
  );
};
