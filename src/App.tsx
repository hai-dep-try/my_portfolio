import { useState } from 'react';
import {
  Home,
  User,
  Briefcase,
  Lightbulb,
  FileText,
  ExternalLink,
  BookOpen,
  Target,
  Award,
  Sparkles
} from 'lucide-react';

// --- MOCK DATA ---
const PROJECTS = [
  {
    id: 1,
    title: "Bài 1: Máy tính & Thiết bị ngoại vi",
    goal: "Thành thạo các thao tác cơ bản trên hệ điều hành Windows để quản lý và tổ chức tệp tin khoa học.",
    journeyConnection: "Đây là bước khởi đầu quan trọng giúp mình xây dựng tư duy quản lý dữ liệu và thiết lập một không gian làm việc số khoa học. Việc tổ chức các cây thư mục bài bản tại đây chính là nền móng giúp mình không bị rối loạn khi lưu trữ các bài nghiên cứu và sản phẩm phức tạp hơn ở các tuần sau.",
    process: [
      {
        title: "Thao tác thư mục",
        desc: "Học cách mở File Explorer, tạo mới và quản lý cấu trúc thư mục học tập cá nhân.",
        feeling: "Ban đầu mình cảm thấy hơi nhàm chán vì nghĩ đây là những thao tác quá cơ bản. Nhưng khi bắt tay vào thiết lập một cấu trúc cây thư mục chuẩn chỉnh, mình mới thấy nó thực sự giúp giải tỏa sự lộn xộn trong máy tính."
      },
      {
        title: "Quản lý tệp tin",
        desc: "Tạo tệp văn bản GhiChu.txt, đổi tên thành GhiChuQuanTrong.txt, thực hành sao chép (Copy) và di chuyển (Cut) tệp vào thư mục con TaiLieu.",
        feeling: "Mình cảm thấy rất hào hứng khi tự tay tìm hiểu và hiểu rõ đường đi cũng như cách thức hệ điều hành quản lý bộ nhớ đệm tạm thời khi thực hiện lệnh Copy so với lệnh Cut."
      },
      {
        title: "Xử lý nâng cao",
        desc: "Thực hành xóa tệp vào Thùng rác (Delete), xóa vĩnh viễn không qua Thùng rác (Shift + Delete) và khôi phục lại tệp tin đã xóa (Restore).",
        feeling: "Mình cảm thấy hơi lo lắng khi nhấn Shift + Delete vì sợ mất dữ liệu vĩnh viễn, nhưng qua đó mình đã hiểu rõ cơ chế giải phóng phân vùng ổ cứng của Windows. Điều này thực sự rất bổ ích!"
      }
    ],
    pdfUrl: "Bai 1 Bao cao.pdf"
  },
  {
    id: 2,
    title: "Bài 2: Khai thác dữ liệu & Thông tin",
    goal: "Nâng cao năng lực Information Literacy (Trí tuệ Thông tin), biết cách tra cứu, sàng lọc và đánh giá độ tin cậy của các nguồn tài liệu học thuật chuyên sâu chuẩn bị cho việc nghiên cứu AI.",
    journeyConnection: "Kế thừa kỹ năng quản lý tệp tin khoa học ở Bài 1, mình đã áp dụng nó để tổ chức và phân loại một lượng lớn tài liệu học thuật khoa học tìm kiếm được. Bài học này giúp mình nâng cao khả năng tự học và nghiên cứu tài liệu chuẩn xác - điều kiện tiên quyết để chuẩn bị nguồn tri thức đầu vào chất lượng cao cho việc tương tác với AI ở Bài 3.",
    process: [
      {
        title: "Thu thập dữ liệu nâng cao",
        desc: "Sử dụng các toán tử tìm kiếm nâng cao (Boolean operators) trên các cơ sở dữ liệu học thuật như Google Scholar và IEEE Xplore để thu thập 10 tài liệu về chủ đề 'AI trong giáo dục'.",
        feeling: "Mình cảm thấy hơi choáng ngợp trước bể thông tin khổng lồ và áp lực khi phải lọc ra các bài viết thực sự chất lượng. Tuy nhiên, việc áp dụng toán tử AND/OR/NOT đã giúp mình tiết kiệm đến 80% thời gian tìm kiếm lan man."
      },
      {
        title: "Đánh giá độ tin cậy",
        desc: "Lập bảng matrix phân tích chéo các nguồn tin dựa trên các tiêu chí cốt lõi: Chỉ số uy tín của tạp chí (Q-ranking), mức độ ảnh hưởng của tác giả và lượt trích dẫn.",
        feeling: "Mình gặp một chút khó khăn và hơi đau đầu vì phải đối chiếu và chấm điểm từng tạp chí khoa học một cách tỉ mỉ. Bù lại, mình cảm thấy rất tự tin và an tâm khi sở hữu một danh mục tài liệu tham khảo chất lượng."
      },
      {
        title: "Ứng dụng AI chuyên sâu",
        desc: "Trải nghiệm sử dụng công cụ AI học thuật chuyên biệt (Consensus/Elicit) để trích xuất tự động dữ liệu nghiên cứu từ các file PDF, giúp tăng tốc độ tổng quan tài liệu (Literature Review).",
        feeling: "Mình vô cùng ngạc nhiên và thích thú! Đây là bước đem lại nhiều cảm xúc nhất khi mình được chứng kiến sức mạnh của AI trong việc đọc hiểu và tóm tắt cực nhanh hàng chục trang tài liệu phức tạp."
      }
    ],
    pdfUrl: "Bài 2 Báo cáo.pdf"
  },
  {
    id: 3,
    title: "Bài 3: Tổng quan về Trí tuệ nhân tạo",
    goal: "Làm chủ kỹ năng Kỹ nghệ Câu lệnh (Prompt Engineering) để giao tiếp chính xác với các Mô hình Ngôn ngữ Lớn (LLMs), biến AI từ một cỗ máy trả lời chung chung thành một 'trợ lý nghiên cứu' đắc lực.",
    journeyConnection: "Nếu ở Bài 2 mình học cách chọn lọc tài liệu nghiên cứu chuẩn xác, thì sang Bài 3, mình dùng chính những tài liệu đó để cung cấp ngữ cảnh (context) cho AI. Mình học được cách điều khiển 'trợ lý AI' thông qua các kỹ thuật prompt nâng cao để tóm tắt chính xác tri thức đã thu thập, hạn chế tối đa lỗi ảo giác của mô hình.",
    process: [
      {
        title: "Thực nghiệm đối chứng",
        desc: "Tiến hành so sánh kết quả đầu ra của ChatGPT/Gemini thông qua 3 cấp độ câu lệnh: Cơ bản - Cải tiến - Nâng cao.",
        feeling: "Ban đầu mình cảm thấy hơi nản lòng khi thấy AI trả lời rất ngô nghê với câu lệnh cơ bản. Nhưng cảm giác tò mò trong mình tăng dần khi thấy chất lượng câu trả lời thay đổi rõ rệt qua từng mức độ cải tiến."
      },
      {
        title: "Áp dụng kỹ thuật phức tạp",
        desc: "Sử dụng phối hợp các kỹ thuật Prompting tiên tiến như: Đóng vai (Role-prompting), Suy luận tuần tự (Chain-of-thought), và Cung cấp ví dụ mẫu (Few-shot) để triệt tiêu hiện tượng 'ảo giác' (hallucination).",
        feeling: "Mình cảm thấy cực kỳ phấn khích! Cảm giác như mình đang trực tiếp huấn luyện và lập trình tư duy cho một bộ não nhân tạo. Khoảnh khắc AI cho ra kết quả chính xác 100% theo đúng định dạng yêu cầu thực sự khiến mình rất thỏa mãn."
      },
      {
        title: "Đúc kết mô hình",
        desc: "Xây dựng thành công mô hình C.R.E.A.TE (Context, Role, Examples, Action, Tone, Exclusions) làm kim chỉ nam cho mọi tương tác với AI.",
        feeling: "Mình rất tự hào vì đã hệ thống hóa được một công thức giao tiếp chuẩn. Nó giúp mình tự tin hơn hẳn khi làm việc với bất kỳ mô hình AI nào trong tương lai."
      }
    ],
    pdfUrl: "Bài 3 Báo cáo.pdf"
  },
  {
    id: 4,
    title: "Bài 4: Giao tiếp & Cộng tác số",
    goal: "Vận dụng hệ sinh thái công cụ số để quản lý tiến độ Agile, kiểm soát mã nguồn và giao tiếp liền mạch trong quá trình phát triển dự án phần mềm 'Adjuge'.",
    journeyConnection: "Bước sang Bài 4, mình nâng tầm kỹ năng từ giao tiếp với AI đơn lẻ (ở Bài 3) lên thành cộng tác làm việc nhóm với các thành viên khác trong môi trường số. Mình học cách điều phối dự án bằng Trello và trực tiếp sử dụng Git/GitHub để quản lý mã nguồn chung – tạo nên một quy trình làm việc nhóm thống nhất và chuyên nghiệp.",
    process: [
      {
        title: "Quản lý tiến độ",
        desc: "Thiết lập bảng Kanban trên Trello, chia nhỏ các tính năng thành các thẻ công việc (Task cards) và gán trách nhiệm rõ ràng để minh bạch hóa workflow.",
        feeling: "Mình cảm thấy rất hào hứng vì mọi công việc của nhóm trở nên cực kỳ rõ ràng, không còn tình trạng đùn đẩy trách nhiệm hay bỏ sót nhiệm vụ."
      },
      {
        title: "Cộng tác mã nguồn",
        desc: "Khởi tạo Repository trên GitHub. Thực hành tạo nhánh phụ (branching), commit mã nguồn và tạo Pull Request để giải quyết các xung đột (Merge Conflict) cùng đồng đội.",
        feeling: "Mình đã vô cùng hoang mang và lo sợ khi gặp phải lỗi xung đột code đầu tiên (Merge Conflict) vì sợ ghi đè làm mất công sức của bạn khác. Tuy nhiên, sau khi giải quyết thành công cùng đồng đội, mình thấy tự tin hơn rất nhiều vào kỹ năng của bản thân."
      },
      {
        title: "Đồng bộ thông tin",
        desc: "Sử dụng Google Docs để viết Đặc tả yêu cầu hệ thống (SRS) theo thời gian thực và dùng Messenger làm kênh Daily Stand-up.",
        feeling: "Mình cảm nhận được sự gắn kết của cả đội khi mọi người cùng nhảy vào gõ phím trên Google Docs và liên tục đóng góp ý tưởng để hoàn thiện tài liệu."
      }
    ],
    pdfUrl: "Bài 4 Báo cáo.pdf"
  },
  {
    id: 5,
    title: "Bài 5: Sáng tạo nội dung số",
    goal: "Ứng dụng linh hoạt các mô hình AI tạo sinh khác nhau để đồng sáng tạo nội dung số chất lượng cao từ ý tưởng, văn bản cho đến hình ảnh minh họa.",
    journeyConnection: "Sau khi đã xây dựng được nền tảng cộng tác nhóm ăn ý ở Bài 4, nhóm mình đã cùng nhau ứng dụng các công cụ AI tạo sinh đã học ở các tuần trước để thực hành đồng sáng tạo nội dung số. Bài tập này giúp mình tích hợp toàn bộ kỹ năng viết prompt và làm việc nhóm để tạo ra một sản phẩm hoàn chỉnh cả về phần chữ, phần ảnh và bố cục.",
    process: [
      {
        title: "Lên ý tưởng & Dàn ý",
        desc: "Sử dụng Claude đóng vai chuyên gia nội dung để brainstorm 3 góc nhìn độc đáo về chủ đề 'AI và Gen Z' và thiết lập dàn ý chi tiết.",
        feeling: "Mình cảm thấy rất được khơi nguồn cảm hứng khi Claude liên tục đưa ra những góc tiếp cận mới lạ mà bản thân mình trước đó chưa hề nghĩ tới."
      },
      {
        title: "Viết chi tiết & Biên tập",
        desc: "Sử dụng ChatGPT viết chi tiết phần mở bài và thân bài, sau đó tự biên tập lại khoảng 50% nội dung để đảm bảo tính tự nhiên và chính xác.",
        feeling: "Mình nhận ra sự quan trọng của bộ lọc con người. Việc tự biên tập lại giúp bài viết có giọng điệu cá nhân chân thực của mình chứ không khô khan hay máy móc."
      },
      {
        title: "Tạo ảnh minh họa",
        desc: "Sử dụng mô hình Imagen tích hợp trong Google Gemini để sản xuất hình ảnh minh họa 3D (khổ 16:9) bám sát nội dung bài viết.",
        feeling: "Mình đã hơi mất kiên nhẫn khi phải generate lại nhiều lần vì AI không hiểu đúng ý chi tiết nhỏ. Nhưng sau khi tinh chỉnh từ khóa miêu tả, bức ảnh cuối cùng ra lò vô cùng đẹp mắt khiến mình rất thỏa mãn."
      },
      {
        title: "Thiết kế bố cục layout",
        desc: "Sử dụng ChatGPT tư vấn cách dàn trang (font chữ, vị trí chèn ảnh, khối trích dẫn) trước khi hoàn thiện sản phẩm trên Microsoft Word.",
        feeling: "Mình cảm thấy rất thú vị khi biết thêm các quy chuẩn typography chuyên nghiệp. Sản phẩm trông sạch đẹp và cao cấp hơn hẳn một báo cáo thông thường."
      }
    ],
    pdfUrl: "Báo cáo tuần 5.pdf",
    productUrl: "AI và Gen Z.pdf"
  },
  {
    id: 6,
    title: "Bài 6: An toàn & Liêm chính học thuật",
    goal: "Hình thành 'hệ miễn dịch số' trước các rủi ro an ninh mạng và thiết lập bộ khung đạo đức cá nhân (AI Ethics) khi làm việc với công nghệ mới.",
    journeyConnection: "Quá trình liên tục tương tác và khai thác sức mạnh của AI trong việc tạo nội dung ở Bài 5 thúc đẩy mình suy nghĩ về trách nhiệm và giới hạn sử dụng công nghệ. Bài học cuối cùng này chính là mảnh ghép hoàn thiện hành trình học tập, giúp mình bảo vệ bản thân an toàn trên không gian số và xác lập bộ nguyên tắc H.O.N.E.S.T để luôn giữ vững sự liêm chính học thuật.",
    process: [
      {
        title: "Bảo mật cá nhân & Chống lừa đảo",
        desc: "Thực hiện rà soát rò rỉ dữ liệu (HaveIBeenPwned), thiết lập hệ thống quản lý mật khẩu tập trung (Bitwarden), và bật xác thực 2 lớp (2FA) cho các tài khoản trọng yếu. Xây dựng checklist 10 điểm nhận diện lừa đảo Kỹ nghệ xã hội.",
        feeling: "Mình thực sự giật mình khi phát hiện email cá nhân của mình đã từng bị rò rỉ thông tin trong một số vụ lộ dữ liệu lớn. Ngay lập tức mình đổi hết mật khẩu và bật 2FA để bảo vệ tài khoản, cảm giác an toàn tăng lên rõ rệt."
      },
      {
        title: "Liêm chính học thuật",
        desc: "Phân tích sự khác biệt giữa Paraphrasing chuẩn mực và lỗi 'đạo văn chắp vá' (Patchwriting) thông qua công cụ Turnitin.",
        feeling: "Mình đã hiểu sâu sắc hơn về tầm quan trọng của việc tôn trọng chất xám của người khác. Bản thân mình nhận ra ranh giới giữa tham khảo lành mạnh và đạo văn đôi khi rất mong manh."
      },
      {
        title: "Thiết lập nguyên tắc H.O.N.E.S.T",
        desc: "Thiết kế Infographic bộ 6 nguyên tắc H.O.N.E.S.T vạch rõ ranh giới: chỉ sử dụng AI làm trợ lý tư duy (Co-pilot), tuyệt đối không dùng AI làm tác giả viết hộ (Auto-pilot).",
        feeling: "Mình cảm thấy trưởng thành và có trách nhiệm hơn khi tự bản thân mình cam kết tuân thủ quy chuẩn sử dụng công nghệ một cách trung thực và bền vững."
      }
    ],
    pdfUrl: "Bài 6 Báo cáo.pdf"
  }
];

// --- COMPONENTS ---

const WelcomeContent = ({ onNavigate }: { onNavigate: (tab: 'about' | 'projects' | 'reflection') => void }) => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
    {/* Hero Banner */}
    <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-48 h-48 bg-blue-500/20 rounded-full blur-xl"></div>

      <div className="relative max-w-2xl space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-md text-white">
          <Sparkles size={12} className="animate-spin-slow" /> HỌC PHẦN KỸ NĂNG SỐ
        </span>
        <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">
          Chào mừng bạn đến với <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-100 to-amber-200">
            Digital Portfolio
          </span>
        </h1>
        <p className="text-base text-blue-100 font-light leading-relaxed">
          Đây là nơi mình hệ thống hóa toàn bộ các minh chứng học tập, sản phẩm thực tế và nhật ký hành trình trưởng thành số của bản thân qua khóa học Kỹ năng số tại Trường Đại học Công nghệ - ĐHQGHN.
        </p>

        {/* Thông tin Định danh Sinh viên */}
        <div className="border-t border-white/20 pt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm text-blue-100">
          <div><span className="font-semibold text-white">Sinh viên:</span> Ninh Đức Hải</div>
          <div><span className="font-semibold text-white">Mã sinh viên:</span> 25021747 </div>
        </div>

        <div className="flex flex-wrap gap-4 pt-1">
          <button
            onClick={() => onNavigate('projects')}
            className="px-5 py-2.5 bg-white text-blue-700 font-bold rounded-xl shadow-md hover:bg-blue-50 hover:scale-[1.02] active:scale-95 transition-all text-xs"
          >
            Khám phá 6 bài học
          </button>
          <button
            onClick={() => onNavigate('about')}
            className="px-5 py-2.5 bg-white/10 text-white font-bold rounded-xl border border-white/20 backdrop-blur-xs hover:bg-white/20 hover:scale-[1.02] active:scale-95 transition-all text-xs"
          >
            Tìm hiểu về mình
          </button>
        </div>
      </div>
    </div>

    {/* Portfolio Goals */}
    <div className="grid md:grid-cols-3 gap-6">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <Award size={24} />
          </div>
          <h3 className="font-bold text-gray-900 text-lg">Năng lực số</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Thể hiện trọn vẹn năng lực tư duy, ứng dụng công nghệ và kỹ năng số mà mình đã tích lũy qua từng tuần học.
          </p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            <FileText size={24} />
          </div>
          <h3 className="font-bold text-gray-900 text-lg">Kho lưu trữ minh chứng</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Hệ thống hóa tất cả các báo cáo lý thuyết và sản phẩm thực hành cá nhân một cách chuyên nghiệp, khoa học.
          </p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
            <BookOpen size={24} />
          </div>
          <h3 className="font-bold text-gray-900 text-lg">Không gian phản ngẫm</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Nơi mình nhìn lại, đúc rút kinh nghiệm thực tiễn và ghi nhận sự thay đổi, trưởng thành trong tư duy học tập số.
          </p>
        </div>
      </div>
    </div>
  </div>
);

const AboutContent = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
      <div className="w-36 h-36 rounded-full overflow-hidden flex-shrink-0 border-4 border-white shadow-lg">
        <img src="/TVH00585.JPG" alt="Ninh Đức Hải" className="w-full h-full object-cover" />
      </div>
      <div className="space-y-3">
        <h2 className="text-3xl font-bold text-gray-900">Ninh Đức Hải</h2>
        <p className="text-lg text-blue-600 font-medium">Sinh viên ngành Khoa học Máy tính - Trường ĐH Công nghệ - ĐHQGHN</p>
        <p className="text-gray-600 leading-relaxed">
          Sở thích của mình là tìm tòi các thuật toán thú vị, tập tành viết code phát triển phần mềm và dùng công nghệ để giải quyết những vấn đề thực tế trong cuộc sống.
          Mình luôn muốn tìm ra cách <strong>tự động hóa quy trình phân tích dữ liệu, tối ưu hóa từng dòng code</strong> sao cho chạy nhanh nhất và tận dụng AI làm trợ thủ đắc lực hỗ trợ tạo ra những sản phẩm thực sự có ích.
        </p>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-2 pt-2">
          {['Khoa học máy tính', 'Lập trình thuật toán', 'Prompt Engineering', 'Git & GitHub', 'Agile / Scrum', 'An toàn số'].map((skill, idx) => (
            <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
      <div className="flex items-center gap-3 mb-4">
        <Target className="text-blue-500" />
        <h3 className="text-xl font-bold text-gray-900">Mục tiêu & Định hướng phát triển</h3>
      </div>
      <p className="text-gray-600 leading-relaxed">
        Mình mong muốn làm chủ các công nghệ số mới để <strong>tối ưu hóa quy trình lập trình (tăng tốc debug runtime, refactor thuật toán và viết script tự động hóa)</strong>.
        Bên cạnh đó, mình hướng tới việc xây dựng các hệ thống phần mềm có tính mở rộng cao và luôn áp dụng quy tắc <strong>Liêm chính học thuật</strong> làm cốt lõi trong việc sử dụng AI học tập.
      </p>
    </div>
  </div>
);

const ProjectsContent = () => {
  const [activeProjectId, setActiveProjectId] = useState<number>(PROJECTS[0].id);
  const activeProject = PROJECTS.find(p => p.id === activeProjectId) || PROJECTS[0];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-gray-900 mb-2">Các dự án & Bài tập thành phần</h2>
        <p className="text-gray-600">Chọn một bài tập dưới đây để xem chi tiết quá trình thực hiện, trải nghiệm cảm xúc và sản phẩm minh chứng.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar / Navigation list of Projects */}
        <div className="lg:col-span-4 space-y-3">
          <div className="hidden lg:block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 px-1">
            Danh sách bài học
          </div>

          {/* Horizontal scroll list for mobile / tablet, vertical list for desktop */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto pb-3 lg:pb-0 scrollbar-none snap-x">
            {PROJECTS.map(project => {
              const isSelected = project.id === activeProjectId;
              return (
                <button
                  key={project.id}
                  onClick={() => setActiveProjectId(project.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 flex-shrink-0 snap-start lg:w-auto ${isSelected
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-100'
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                    }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0 ${isSelected ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-500'
                      }`}>
                      {project.id}
                    </span>
                    <span className="font-semibold text-sm truncate">{project.title}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed view of active project */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 animate-in fade-in duration-300">
            {/* Title & Goal */}
            <div className="border-b border-gray-100 pb-6 mb-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 mb-3">
                Bài tập số {activeProject.id}
              </span>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{activeProject.title}</h3>

              <div className="space-y-4">
                {/* Cầu nối hành trình */}
                <div className="bg-gradient-to-r from-indigo-50/80 to-blue-50/50 p-4 rounded-xl border border-indigo-100">
                  <h4 className="font-bold text-indigo-800 mb-2 flex items-center gap-2 text-sm">
                    <Sparkles size={16} className="text-indigo-600 animate-pulse" /> CẦU NỐI HÀNH TRÌNH
                  </h4>
                  <p className="text-gray-700 text-sm leading-relaxed italic">
                    "{activeProject.journeyConnection}"
                  </p>
                </div>

                {/* Mục tiêu bài tập */}
                <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                  <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2 text-sm">
                    <Target size={16} /> MỤC TIÊU BÀI TẬP
                  </h4>
                  <p className="text-gray-700 text-sm leading-relaxed">{activeProject.goal}</p>
                </div>
              </div>
            </div>

            {/* Quá trình thực hiện & Cảm xúc */}
            <div className="space-y-6 mb-8">
              <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Briefcase size={18} /> Quá trình thực hiện & Nhật ký hành trình
              </h4>

              <div className="relative pl-4 border-l-2 border-gray-100 space-y-8">
                {activeProject.process.map((step, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle icon on the timeline */}
                    <span className="absolute -left-[25px] top-1.5 w-3.5 h-3.5 rounded-full bg-blue-500 border-4 border-white shadow-xs"></span>

                    <div>
                      <h5 className="font-semibold text-gray-900 text-base mb-1">
                        Bước {idx + 1}: {step.title}
                      </h5>
                      <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                        {step.desc}
                      </p>

                      {/* Emotion highlight card */}
                      <div className="bg-amber-50/60 border border-amber-100/70 rounded-xl p-4 flex gap-3">
                        <div className="text-amber-500 mt-0.5 flex-shrink-0">
                          <Sparkles size={16} className="animate-pulse" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block mb-1">
                            Trải nghiệm & Cảm xúc
                          </span>
                          <p className="text-amber-900 text-xs italic leading-relaxed">
                            "{step.feeling}"
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Minh chứng & Sản phẩm */}
            <div className="border-t border-gray-100 pt-6">
              <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText size={18} /> Sản phẩm & Minh chứng
              </h4>

              {activeProject.pdfUrl ? (
                <div className="space-y-6">
                  {/* Báo cáo lý thuyết */}
                  <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50 shadow-sm">
                    {/* PDF Toolbar */}
                    <div className="bg-gray-100 border-b border-gray-200 px-4 py-2.5 flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="text-red-500 flex-shrink-0" size={18} />
                        <span className="text-sm font-semibold text-gray-700 truncate">Báo cáo: {activeProject.pdfUrl}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={encodeURI(`/${activeProject.pdfUrl}`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs bg-white text-gray-700 border border-gray-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-gray-50 transition-colors shadow-xs"
                        >
                          <ExternalLink size={14} /> Mở tab mới
                        </a>
                        <a
                          href={encodeURI(`/${activeProject.pdfUrl}`)}
                          download={activeProject.pdfUrl}
                          className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-blue-700 transition-colors shadow-xs font-medium"
                        >
                          Tải xuống
                        </a>
                      </div>
                    </div>

                    {/* PDF Iframe Viewer */}
                    <div className="w-full h-[550px] bg-white relative">
                      <iframe
                        src={encodeURI(`/${activeProject.pdfUrl}`)}
                        className="w-full h-full border-none"
                        title={`PDF Báo cáo ${activeProject.title}`}
                      />
                    </div>
                  </div>

                  {/* Sản phẩm thực tế (nếu có) */}
                  {activeProject.productUrl && (
                    <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50 shadow-sm">
                      {/* PDF Toolbar */}
                      <div className="bg-gray-100 border-b border-gray-200 px-4 py-2.5 flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className="text-blue-500 flex-shrink-0" size={18} />
                          <span className="text-sm font-semibold text-gray-700 truncate">Sản phẩm: {activeProject.productUrl}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <a
                            href={encodeURI(`/${activeProject.productUrl}`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs bg-white text-gray-700 border border-gray-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-gray-50 transition-colors shadow-xs"
                          >
                            <ExternalLink size={14} /> Mở tab mới
                          </a>
                          <a
                            href={encodeURI(`/${activeProject.productUrl}`)}
                            download={activeProject.productUrl}
                            className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-blue-700 transition-colors shadow-xs font-medium"
                          >
                            Tải xuống
                          </a>
                        </div>
                      </div>

                      {/* PDF Iframe Viewer */}
                      <div className="w-full h-[550px] bg-white relative">
                        <iframe
                          src={encodeURI(`/${activeProject.productUrl}`)}
                          className="w-full h-full border-none"
                          title={`PDF Sản phẩm ${activeProject.title}`}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-gray-50 rounded-xl p-8 text-center border border-dashed border-gray-300">
                  <FileText className="text-gray-400 mx-auto mb-2" size={36} />
                  <p className="text-sm text-gray-500 font-medium">Báo cáo đang được cập nhật</p>
                  <p className="text-xs text-gray-400 mt-1">Tài liệu minh chứng cho bài tập này chưa được tải lên hệ thống.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ReflectionContent = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Lightbulb className="text-yellow-500" /> Tổng kết & Phản ngẫm
      </h2>

      <div className="space-y-6">
        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-2">1. Trải nghiệm và cảm nhận</h3>
          <p className="text-gray-600 leading-relaxed text-justify">
            Từ những ngày đầu còn bỡ ngỡ với các công cụ như ChatGPT, Notion hay Trello, đến nay mình đã có thể tự tay cấu trúc và hoàn thiện Portfolio này. Quá trình này thực sự thay đổi hoàn toàn tư duy của mình: công nghệ không chỉ là những thứ để giải trí, mà là đòn bẩy tư duy tuyệt vời giúp tăng tốc quá trình học tập và làm việc nếu mình biết khai thác đúng cách.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-2">2. Kiến thức và kỹ năng quan trọng nhất</h3>
          <div className="grid md:grid-cols-2 gap-4 mt-3">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
              <h4 className="font-semibold text-blue-700 mb-2">Kỹ năng viết Prompt</h4>
              <p className="text-sm text-gray-600">
                Làm chủ kỹ thuật thiết kế <strong>Prompt Nâng cao</strong> (như Chain-of-Thought hay Few-shot). Hiểu rõ cách phân tích và kiểm soát chất lượng dữ liệu đầu ra từ AI để giảm thiểu tối đa hiện tượng <strong>Hallucination (Ảo giác AI)</strong> khi viết code hay phân tích học thuật.
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
              <h4 className="font-semibold text-blue-700 mb-2">Hợp tác trực tuyến</h4>
              <p className="text-sm text-gray-600">
                Thực hành <strong>Quản lý tiến độ Agile</strong> trên Trello và quản lý mã nguồn qua <strong>GitHub</strong> thông qua dự án <strong>Adjuge</strong>. Mình học được cách phối hợp tổ chức các nhánh phát triển độc lập và trực tiếp <strong>giải quyết xung đột mã nguồn (merge conflict)</strong> khi tích hợp code chung với cả nhóm.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-2">3. Kết quả & Quá trình rèn luyện</h3>
          <ul className="space-y-3 text-gray-600 text-justify">
            <li className="flex items-start gap-2">
              <Award className="text-green-500 flex-shrink-0 mt-1" size={18} />
              <span><strong>Kết quả:</strong> Xây dựng được quy tắc cá nhân để bảo vệ sự <strong>Liêm chính học thuật</strong>, tuyệt đối không copy-paste mù quáng mà luôn tự mình kiểm tra tính đúng đắn và tối ưu lại thuật toán do AI đề xuất.</span>
            </li>
            <li className="flex items-start gap-2">
              <Target className="text-red-400 flex-shrink-0 mt-1" size={18} />
              <span><strong>Quá trình rèn luyện:</strong> Hồi mới mày mò học Prompt Engineering để tạo script tự động hóa, mình đã viết câu lệnh cơ bản sơ sài khiến AI liên tục trả về code rác và lỗi logic do hiện tượng <strong>Hallucination</strong>. Mình đã tự vượt qua bằng cách chuyển sang cấu trúc <strong>Prompt Nâng cao</strong> (đóng vai kỹ sư phần mềm, phân rã tác vụ lớn thành các bước tuần tự rõ ràng kèm dữ liệu mẫu) để kiểm soát chất lượng sinh code.</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </div>
);

// --- MAIN LAYOUT ---

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'projects' | 'reflection'>('home');

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-12">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Digital Portfolio.
              </span>
            </div>
            <div className="flex space-x-1 sm:space-x-4 items-center">
              <button
                onClick={() => setActiveTab('home')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${activeTab === 'home' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
              >
                <Home size={16} /> <span className="hidden sm:inline">Trang chủ</span>
              </button>
              <button
                onClick={() => setActiveTab('about')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${activeTab === 'about' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
              >
                <User size={16} /> <span className="hidden sm:inline">Giới thiệu</span>
              </button>
              <button
                onClick={() => setActiveTab('projects')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${activeTab === 'projects' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
              >
                <Briefcase size={16} /> <span className="hidden sm:inline">Dự án</span>
              </button>
              <button
                onClick={() => setActiveTab('reflection')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${activeTab === 'reflection' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
              >
                <BookOpen size={16} /> <span className="hidden sm:inline">Phản ngẫm</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeTab === 'home' && <WelcomeContent onNavigate={(tab) => setActiveTab(tab)} />}
        {activeTab === 'about' && <AboutContent />}
        {activeTab === 'projects' && <ProjectsContent />}
        {activeTab === 'reflection' && <ReflectionContent />}
      </main>
    </div>
  );
}