import { useState } from "react";
import "./reportHistory.css";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

function ReportHistoryModal({ isOpen, onClose }: Props) {
  const [activeTab, setActiveTab] = useState<"mine" | "about">("mine");

  if (!isOpen) return null;

  return (
    <div className="report-modal-overlay" onClick={onClose}>
      <div
        className="report-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="report-modal-header">
          <div className="title">Lịch sử báo cáo</div>
          <div className="close-btn" onClick={onClose}>×</div>
        </div>

        {/* TABS */}
        <div className="report-tabs">
          <div
            className={`tab ${activeTab === "mine" ? "active" : ""}`}
            onClick={() => setActiveTab("mine")}
          >
            Báo cáo của tôi
          </div>

          <div
            className={`tab ${activeTab === "about" ? "active" : ""}`}
            onClick={() => setActiveTab("about")}
          >
            Báo cáo về tôi
          </div>
        </div>

        {/* CONTENT */}
        <div className="report-content">
          {activeTab === "mine" ? (
            <div>
              {/* Fake data demo */}
              <div className="report-item">
                <div className="report-text">
                  Bạn đã báo cáo bài viết của user A
                </div>
                <div className="report-status pending">Đang xử lý</div>
              </div>

              <div className="report-item">
                <div className="report-text">
                  Bạn đã báo cáo bình luận của user B
                </div>
                <div className="report-status done">Đã xử lý</div>
              </div>
            </div>
          ) : (
            <div>
              <div className="report-item">
                <div className="report-text">
                  User C đã báo cáo bài viết của bạn
                </div>
                <div className="report-status pending">Đang xử lý</div>
              </div>

              <div className="report-item">
                <div className="report-text">
                  User D đã báo cáo bạn
                </div>
                <div className="report-status rejected">Đã từ chối</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ReportHistoryModal;