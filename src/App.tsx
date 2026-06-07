import { useState } from 'react';
import {
  User,
  Briefcase,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  FileText,
  ExternalLink,
  BookOpen,
  Target,
  Award
} from 'lucide-react';

// --- MOCK DATA ---
const PROJECTS = [
  {
    id: 1,
    title: "Bài 1: Máy tính và các thiết bị ngoại vi",
    goal: "Xây dựng tư duy quản lý dữ liệu khoa học, áp dụng quy tắc đặt tên chuẩn mực để tối ưu hóa việc lưu trữ, tìm kiếm mã nguồn và tài liệu cho các dự án phần mềm.",
    process: [
      "Thiết lập cấu trúc: Thay vì để tệp tin lộn xộn ở màn hình Desktop, mình đã xây dựng một cây thư mục phân cấp theo logic dự án phần mềm (Root > Src > Docs > Assets).",
      "Chuẩn hóa định dạng: Áp dụng quy tắc đặt tên không dấu, không khoảng trắng, sử dụng chuẩn snake_case (ví dụ: bao_cao_adjuge.pdf) hoặc camelCase cho toàn bộ thư mục và tệp tin. Điều này giúp tránh tuyệt đối các lỗi gãy đường dẫn (broken path) khi tải code lên các server hoặc GitHub sau này."
    ],
    pdfUrl: "Bai 1 Bao cao.pdf"
  },
  {
    id: 2,
    title: "Bài 2: Khai thác dữ liệu và thông tin",
    goal: "Nâng cao năng lực Information Literacy (Trí tuệ Thông tin), biết cách tra cứu, sàng lọc và đánh giá độ tin cậy của các nguồn tài liệu học thuật chuyên sâu chuẩn bị cho việc nghiên cứu AI.",
    process: [
      "Thu thập dữ liệu: Sử dụng các toán tử tìm kiếm nâng cao (Boolean operators) trên các cơ sở dữ liệu học thuật như Google Scholar và IEEE Xplore để thu thập 10 tài liệu về chủ đề \"AI trong giáo dục\".",
      "Đánh giá độ tin cậy: Lập bảng matrix phân tích chéo các nguồn tin dựa trên các tiêu chí cốt lõi: Chỉ số uy tín của tạp chí (Q-ranking), mức độ ảnh hưởng của tác giả và lượt trích dẫn.",
      "Ứng dụng AI chuyên sâu: Trải nghiệm sử dụng công cụ AI học thuật chuyên biệt (Consensus/Elicit) để trích xuất tự động dữ liệu nghiên cứu từ các file PDF, giúp tăng tốc độ tổng quan tài liệu (Literature Review)."
    ],
    pdfUrl: "Bài 2 Báo cáo.pdf"
  },
  {
    id: 3,
    title: "Bài 3: Tổng quan về trí tuệ nhân tạo",
    goal: "Làm chủ kỹ năng Kỹ nghệ Câu lệnh (Prompt Engineering) để giao tiếp chính xác với các Mô hình Ngôn ngữ Lớn (LLMs), biến AI từ một cỗ máy trả lời chung chung thành một \"trợ lý nghiên cứu\" đắc lực.",
    process: [
      "Thực nghiệm đối chứng: Tiến hành so sánh kết quả đầu ra của ChatGPT/Gemini thông qua 3 cấp độ câu lệnh: Cơ bản - Cải tiến - Nâng cao.",
      "Áp dụng kỹ thuật phức tạp: Sử dụng phối hợp các kỹ thuật Prompting tiên tiến như: Đóng vai (Role-prompting), Suy luận tuần tự (Chain-of-thought), và Cung cấp ví dụ mẫu (Few-shot). Việc này giúp ép AI phải tuân thủ nghiêm ngặt định dạng đầu ra và triệt tiêu hiện tượng \"ảo giác\" (hallucination).",
      "Đúc kết: Xây dựng thành công mô hình C.R.E.A.T.E (Context, Role, Examples, Action, Tone, Exclusions) làm kim chỉ nam cho mọi tương tác với AI sau này."
    ],
    pdfUrl: "Bài 3 Báo cáo.pdf"
  },
  {
    id: 4,
    title: "Bài 4: Giao tiếp & hợp tác trong môi trường số",
    goal: "Vận dụng hệ sinh thái công cụ số để quản lý tiến độ Agile, kiểm soát mã nguồn và giao tiếp liền mạch trong quá trình phát triển dự án phần mềm \"Adjuge\".",
    process: [
      "Quản lý tiến độ: Thiết lập bảng Kanban trên Trello, chia nhỏ các tính năng thành các thẻ công việc (Task cards) và gán trách nhiệm rõ ràng để minh bạch hóa workflow.",
      "Cộng tác mã nguồn: Khởi tạo Repository trên GitHub. Thay vì code trực tiếp lên nhánh main, mình thực hành việc tạo nhánh phụ (branching), commit mã nguồn và tạo Pull Request để giải quyết các xung đột (Merge Conflict) cùng đồng đội.",
      "Đồng bộ thông tin: Sử dụng Google Docs để viết Đặc tả yêu cầu hệ thống (SRS) theo thời gian thực và dùng Messenger làm kênh Daily Stand-up (cập nhật tiến độ hằng ngày)."
    ],
    pdfUrl: "Bài 4 Báo cáo.pdf"
  },
  {
    id: 5,
    title: "Bài 5: Sáng tạo nội dung số",
    goal: "Vận dụng đa công cụ sáng tạo để thiết kế các ấn phẩm truyền thông đa phương tiện, giúp trực quan hóa và \"tiếp thị\" các tính năng kỹ thuật khô khan của phần mềm đến người dùng cuối.",
    process: [
      "Lập kế hoạch nội dung: Sử dụng tính năng Database của Notion để xây dựng Content Calendar (Lịch trình đăng bài), viết kịch bản chi tiết trước khi thiết kế.",
      "Thiết kế hình ảnh: Dùng Canva để chuyển đổi các luồng dữ liệu (Data flow) phức tạp thành một Infographic 4 bước thân thiện, và thiết kế một Poster sự kiện ra mắt có độ tương phản cao, tích hợp mã QR.",
      "Sản xuất Video: Quay màn hình thao tác tính năng (Screencast) bằng OBS, sau đó đưa vào CapCut PC để tăng tốc độ, chèn phụ đề tự động (Auto-captions) và âm thanh tạo ra một video TikTok/Reels hướng dẫn dài 60 giây."
    ],
    pdfUrl: "Báo cáo tuần 5.pdf",
    productUrl: "AI và Gen Z.pdf"
  },
  {
    id: 6,
    title: "Bài 6: An toàn và liêm chính học thuật",
    goal: "Hình thành \"hệ miễn dịch số\" trước các rủi ro an ninh mạng và thiết lập bộ khung đạo đức cá nhân (AI Ethics) khi làm việc với công nghệ mới.",
    process: [
      "Bảo mật cá nhân & Chống lừa đảo: Thực hiện rà soát rò rỉ dữ liệu (HaveIBeenPwned), thiết lập hệ thống quản lý mật khẩu tập trung (Bitwarden), và bật xác thực 2 lớp (2FA) cho các tài khoản trọng yếu (GitHub, Google). Xây dựng checklist 10 điểm nhận diện lừa đảo Kỹ nghệ xã hội (Social Engineering).",
      "Liêm chính học thuật: Phân tích sự khác biệt giữa Paraphrasing chuẩn mực và lỗi \"đạo văn chắp vá\" (Patchwriting) thông qua công cụ Turnitin.",
      "Thiết lập nguyên tắc: Xây dựng và thiết kế Infographic bộ 6 nguyên tắc H.O.N.E.S.T. Bộ nguyên tắc này vạch rõ ranh giới: chỉ sử dụng AI làm trợ lý tư duy (Co-pilot), tuyệt đối không dùng AI làm tác giả viết hộ (Auto-pilot) và luôn minh bạch trong việc trích dẫn APA/Harvard."
    ],
    pdfUrl: "Bài 6 Báo cáo.pdf"
  }
];

// --- COMPONENTS ---

const HomeContent = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
      <div className="w-32 h-32 rounded-full overflow-hidden flex-shrink-0 border-4 border-white shadow-lg">
        <img src="/TVH00585.JPG" alt="Ninh Đức Hải" className="w-full h-full object-cover" />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Ninh Đức Hải</h1>
        <p className="text-lg text-blue-600 font-medium mb-4">Sinh viên ngành KHMT trường ĐH Công Nghệ - ĐHQG Hà Nội</p>
        <p className="text-gray-600 leading-relaxed">
          Sở thích của mình là tìm tòi các thuật toán thú vị, tập tành viết code phát triển phần mềm và dùng công nghệ để giải quyết những vấn đề thực tế trong cuộc sống.
          Mình luôn muốn tìm ra cách <strong>tự động hóa quy trình phân tích dữ liệu, tối ưu hóa từng dòng code</strong> sao cho chạy nhanh nhất và tận dụng AI làm trợ thủ đắc lực hỗ trợ tạo ra những sản phẩm thực sự có ích.
        </p>
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <Target className="text-blue-500" />
          <h2 className="text-xl font-bold text-gray-800">Mục tiêu & Định hướng</h2>
        </div>
        <p className="text-gray-600 leading-relaxed">
          Mong muốn làm chủ các công nghệ mới để <strong>tối ưu hóa quy trình lập trình (debug runtime, refactor thuật toán và viết script tự động hóa)</strong>.
          Bên cạnh đó, hướng tới việc xây dựng các hệ thống phần mềm có tính mở rộng cao và áp dụng quy tắc <strong>Liêm chính học thuật</strong> trong việc sử dụng AI.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <Award className="text-blue-500" />
          <h2 className="text-xl font-bold text-gray-800">Mục tiêu Portfolio</h2>
        </div>
        <ul className="space-y-2 text-gray-600">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0"></span>
            Thể hiện năng lực và kỹ năng số đã tích lũy.
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0"></span>
            Hệ thống hóa sản phẩm cá nhân một cách khoa học.
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0"></span>
            Tạo không gian chuyên nghiệp để chia sẻ với giảng viên và nhà tuyển dụng.
          </li>
        </ul>
      </div>
    </div>
  </div>
);

const ProjectCard = ({ project }: { project: typeof PROJECTS[0] & { productUrl?: string } }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
      >
        <h3 className="text-lg font-semibold text-gray-800 text-left">{project.title}</h3>
        {isOpen ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
      </button>

      {isOpen && (
        <div className="px-6 pb-6 pt-2 border-t border-gray-100 animate-in slide-in-from-top-2 duration-300">
          <div className="bg-blue-50/50 p-4 rounded-lg mb-6 border border-blue-100">
            <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
              <Target size={18} /> Mục tiêu bài tập
            </h4>
            <p className="text-gray-700 text-sm">{project.goal}</p>
          </div>

          <div className="mb-6">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Briefcase size={18} /> Quá trình thực hiện
            </h4>
            <ul className="space-y-2">
              {project.process.map((step, idx) => (
                <li key={idx} className="text-gray-600 text-sm flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-1.5 flex-shrink-0"></span>
                  {step}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <FileText size={18} /> Sản phẩm & Minh chứng
            </h4>

            {project.pdfUrl ? (
              <div className="space-y-6">
                {/* Báo cáo lý thuyết */}
                <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50 shadow-sm">
                  {/* PDF Toolbar */}
                  <div className="bg-gray-100 border-b border-gray-200 px-4 py-2.5 flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="text-red-500 flex-shrink-0" size={18} />
                      <span className="text-sm font-semibold text-gray-700 truncate">Báo cáo: {project.pdfUrl}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={encodeURI(`/${project.pdfUrl}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs bg-white text-gray-700 border border-gray-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-gray-50 transition-colors shadow-xs"
                      >
                        <ExternalLink size={14} /> Mở tab mới
                      </a>
                      <a
                        href={encodeURI(`/${project.pdfUrl}`)}
                        download={project.pdfUrl}
                        className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-blue-700 transition-colors shadow-xs font-medium"
                      >
                        Tải xuống
                      </a>
                    </div>
                  </div>

                  {/* PDF Iframe Viewer */}
                  <div className="w-full h-[550px] bg-white relative">
                    <iframe
                      src={encodeURI(`/${project.pdfUrl}`)}
                      className="w-full h-full border-none"
                      title={`PDF Báo cáo ${project.title}`}
                    />
                  </div>
                </div>

                {/* Sản phẩm thực tế (nếu có) */}
                {project.productUrl && (
                  <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50 shadow-sm">
                    {/* PDF Toolbar */}
                    <div className="bg-gray-100 border-b border-gray-200 px-4 py-2.5 flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="text-blue-500 flex-shrink-0" size={18} />
                        <span className="text-sm font-semibold text-gray-700 truncate">Sản phẩm: {project.productUrl}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={encodeURI(`/${project.productUrl}`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs bg-white text-gray-700 border border-gray-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-gray-50 transition-colors shadow-xs"
                        >
                          <ExternalLink size={14} /> Mở tab mới
                        </a>
                        <a
                          href={encodeURI(`/${project.productUrl}`)}
                          download={project.productUrl}
                          className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-blue-700 transition-colors shadow-xs font-medium"
                        >
                          Tải xuống
                        </a>
                      </div>
                    </div>

                    {/* PDF Iframe Viewer */}
                    <div className="w-full h-[550px] bg-white relative">
                      <iframe
                        src={encodeURI(`/${project.productUrl}`)}
                        className="w-full h-full border-none"
                        title={`PDF Sản phẩm ${project.title}`}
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
      )}
    </div>
  );
};

const ProjectsContent = () => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Các dự án & Bài tập thành phần</h2>
      <p className="text-gray-600">Tổng hợp 6 bài tập cốt lõi minh chứng cho quá trình học tập và rèn luyện kỹ năng số.</p>
    </div>

    <div className="space-y-4">
      {PROJECTS.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  </div>
);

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
  const [activeTab, setActiveTab] = useState<'home' | 'projects' | 'reflection'>('home');

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-12">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeTab === 'home' && <HomeContent />}
        {activeTab === 'projects' && <ProjectsContent />}
        {activeTab === 'reflection' && <ReflectionContent />}
      </main>
    </div>
  );
}