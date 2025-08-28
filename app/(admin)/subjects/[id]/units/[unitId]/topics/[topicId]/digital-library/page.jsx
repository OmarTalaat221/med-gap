"use client";
import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  Upload,
  Search,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Download,
  FileText,
  AlertCircle,
  Book,
  Menu,
  Plus,
  X,
  Calendar,
  Eye,
  Image as ImageIcon,
  Copy,
  CheckCircle,
  BookOpen,
  Users,
  BarChart3,
  Filter,
} from "lucide-react";
import {
  Input,
  Button,
  Select,
  Dropdown,
  Badge,
  Upload as AntUpload,
  message,
  Modal,
  Form,
  TextArea,
  Tooltip,
  Card,
} from "antd";
import BreadcrumbsShowcase from "../../../../../../../../../components/ui/BreadCrumbs";
import { useParams } from "next/navigation";
import { subjects } from "../../../../../../../../../data/subjects";

const { Option } = Select;
const { TextArea: AntTextArea } = Input;

const DigitalLibrary = () => {
  // Sample PDF URLs - different PDFs for each document
  const samplePDFs = {
    "medical-anatomy":
      "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
    "physiology-guide":
      "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
    "clinical-procedures":
      "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
    pharmacology:
      "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
  };

  const { id, unitId, topicId } = useParams();

  const selectedSubjectAndUnitWithTopic = useMemo(() => {
    const subject = subjects.find((subject) => subject.code == id);
    const unit = subject?.units.find(
      (unit) => unit.name == decodeURIComponent(unitId)
    );
    const topic = unit?.topics.find(
      (topic) => topic.name == decodeURIComponent(topicId)
    );

    return { subject, unit, topic };
  }, [id, unitId, topicId]);

  const [selectedDoc, setSelectedDoc] = useState("medical-anatomy");
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(200);
  const [searchTerm, setSearchTerm] = useState("");
  const [pdfSearchTerm, setPdfSearchTerm] = useState("");
  const [pdfDoc, setPdfDoc] = useState(null);
  const [totalPages, setTotalPages] = useState(0);
  const [uploadModal, setUploadModal] = useState(false);
  const [uploadForm] = Form.useForm();
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadedPDF, setUploadedPDF] = useState(null);
  const [selectedText, setSelectedText] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [currentSearchIndex, setCurrentSearchIndex] = useState(-1);
  const [isSearching, setIsSearching] = useState(false);
  const [textLayer, setTextLayer] = useState(null);
  const [copySuccess, setCopySuccess] = useState(false);

  const canvasRef = useRef(null);
  const textLayerRef = useRef(null);
  const containerRef = useRef(null);
  const topbarRef = useRef(null);
  const pdfViewerRef = useRef(null);

  const [documents, setDocuments] = useState([
    {
      id: "medical-anatomy",
      title: "Medical Anatomy Fundamentals",
      fileName: "medical-anatomy-fundamentals.pdf",
      status: "Processed",
      statusColor: "green",
      size: "15 MB",
      pages: 245,
      sections: 12,
      uploadDate: "2024-01-15",
      views: 1240,
      pdfUrl: samplePDFs["medical-anatomy"],
      thumbnail:
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=150&h=200&fit=crop&crop=center",
      description:
        "Comprehensive guide to human anatomy with detailed illustrations and explanations.",
    },
    {
      id: "physiology-guide",
      title: "Physiology Study Guide",
      fileName: "physiology-study-guide.pdf",
      status: "Processing",
      statusColor: "orange",
      size: "8.5 MB",
      pages: 156,
      sections: 8,
      uploadDate: "2024-01-20",
      views: 892,
      pdfUrl: samplePDFs["physiology-guide"],
      thumbnail:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=150&h=200&fit=crop&crop=center",
      description:
        "Essential physiology concepts for medical students and professionals.",
    },
    {
      id: "clinical-procedures",
      title: "Clinical Procedures Manual",
      fileName: "clinical-procedures-manual.pdf",
      status: "Processed",
      statusColor: "green",
      size: "21 MB",
      pages: 389,
      sections: 25,
      uploadDate: "2024-01-10",
      views: 2156,
      pdfUrl: samplePDFs["clinical-procedures"],
      thumbnail:
        "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=150&h=200&fit=crop&crop=center",
      description:
        "Step-by-step clinical procedures with safety guidelines and best practices.",
    },
    {
      id: "pharmacology",
      title: "Pharmacology Reference",
      fileName: "pharmacology-reference.pdf",
      status: "Processed",
      statusColor: "green",
      size: "12 MB",
      pages: 198,
      sections: 15,
      uploadDate: "2024-01-25",
      views: 567,
      pdfUrl: samplePDFs["pharmacology"],
      thumbnail:
        "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=150&h=200&fit=crop&crop=center",
      description:
        "Complete pharmacology reference with drug interactions and dosage guidelines.",
    },
  ]);

  const currentDoc = documents.find((doc) => doc.id === selectedDoc);

  // Keyboard navigation handler
  const handleKeyboardNavigation = (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
      return;
    }

    if (e.key === "ArrowLeft") {
      e.preventDefault();

      setCurrentPage(Math.max(1, currentPage - 1));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setCurrentPage(Math.min(totalPages, currentPage + 1));
    }
  };

  // Load PDF.js
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    script.async = true;
    script.onload = () => {
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        // Load the first document by default
        if (currentDoc?.pdfUrl) {
          loadPDF(currentDoc.pdfUrl);
        }
      }
    };
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  useEffect(() => {
    if (currentDoc?.pdfUrl && window.pdfjsLib) {
      loadPDF(currentDoc.pdfUrl);
      setDocuments((prev) =>
        prev.map((doc) =>
          doc.id === selectedDoc ? { ...doc, views: doc.views + 1 } : doc
        )
      );
    }
  }, [selectedDoc]);

  // Load and render PDF
  const loadPDF = async (pdfUrl) => {
    if (!window.pdfjsLib) {
      message.error("PDF.js is not loaded yet. Please try again.");
      return;
    }

    try {
      const loadingTask = window.pdfjsLib.getDocument(pdfUrl);
      const pdf = await loadingTask.promise;
      setPdfDoc(pdf);
      setTotalPages(pdf.numPages);
      setCurrentPage(1);
      setPdfSearchTerm("");
      setSearchResults([]);
      setCurrentSearchIndex(-1);
      renderPage(pdf, 1);
    } catch (error) {
      console.error("Error loading PDF:", error);
      message.error("Error loading PDF file");
    }
  };

  // Render specific page with text layer
  const renderPage = async (pdf, pageNumber) => {
    if (!pdf || !canvasRef.current) return;

    try {
      const page = await pdf.getPage(pageNumber);
      const viewport = page.getViewport({ scale: zoom / 100 });

      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");

      canvas.height = viewport.height;
      canvas.width = viewport.width;

      // Clear previous text layer
      if (textLayerRef.current) {
        textLayerRef.current.innerHTML = "";
      }

      const renderContext = {
        canvasContext: context,
        viewport: viewport,
      };

      // Render the page
      await page.render(renderContext).promise;

      // Add text layer for selection and search
      if (textLayerRef.current) {
        const textContent = await page.getTextContent();
        setTextLayer(textContent);

        // Create text layer div
        textLayerRef.current.style.position = "absolute";
        textLayerRef.current.style.left = "0";
        textLayerRef.current.style.top = "0";
        textLayerRef.current.style.right = "0";
        textLayerRef.current.style.bottom = "0";
        textLayerRef.current.style.overflow = "hidden";
        textLayerRef.current.style.opacity = "0.2";
        textLayerRef.current.style.lineHeight = "1.0";

        // Render text items
        const textLayer = new window.pdfjsLib.TextLayer({
          textContentSource: textContent,
          container: textLayerRef.current,
          viewport: viewport,
          enhanceTextSelection: true,
        });

        textLayer.render();
      }

      // Highlight search results if any
      if (pdfSearchTerm && searchResults.length > 0) {
        highlightSearchResults();
      }
    } catch (error) {
      console.error("Error rendering page:", error);
    }
  };

  // Search in PDF
  const searchInPDF = async (searchTerm) => {
    if (!pdfDoc || !searchTerm.trim()) {
      setSearchResults([]);
      setCurrentSearchIndex(-1);
      return;
    }

    setIsSearching(true);
    const results = [];

    try {
      for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
        const page = await pdfDoc.getPage(pageNum);
        const textContent = await page.getTextContent();

        const pageText = textContent.items
          .map((item) => item.str)
          .join(" ")
          .toLowerCase();

        const searchTermLower = searchTerm.toLowerCase();
        let index = 0;

        while ((index = pageText.indexOf(searchTermLower, index)) !== -1) {
          results.push({
            pageNum,
            index,
            text: pageText.substr(Math.max(0, index - 50), 100),
          });
          index += searchTermLower.length;
        }
      }

      setSearchResults(results);
      setCurrentSearchIndex(results.length > 0 ? 0 : -1);

      if (results.length > 0) {
        // Go to first result
        if (results[0].pageNum !== currentPage) {
          setCurrentPage(results[0].pageNum);
        }
        message.success(`Found ${results.length} results`);
      } else {
        message.info("No results found");
      }
    } catch (error) {
      console.error("Search error:", error);
      message.error("Error searching PDF");
    } finally {
      setIsSearching(false);
    }
  };

  // Highlight search results on current page
  const highlightSearchResults = () => {
    if (!textLayerRef.current || !pdfSearchTerm) return;

    const textElements = textLayerRef.current.querySelectorAll("span");
    textElements.forEach((element) => {
      const text = element.textContent.toLowerCase();
      const searchTerm = pdfSearchTerm.toLowerCase();

      if (text.includes(searchTerm)) {
        element.style.backgroundColor = "#ffeb3b";
        element.style.color = "#000";
      }
    });
  };

  // Navigate search results
  const navigateSearchResult = (direction) => {
    if (searchResults.length === 0) return;

    let newIndex = currentSearchIndex;
    if (direction === "next") {
      newIndex = (currentSearchIndex + 1) % searchResults.length;
    } else {
      newIndex =
        currentSearchIndex <= 0
          ? searchResults.length - 1
          : currentSearchIndex - 1;
    }

    setCurrentSearchIndex(newIndex);
    const result = searchResults[newIndex];

    if (result.pageNum !== currentPage) {
      setCurrentPage(result.pageNum);
    }
  };

  // Handle page change
  useEffect(() => {
    if (pdfDoc) {
      renderPage(pdfDoc, currentPage);
    }
  }, [pdfDoc, currentPage, zoom]);

  // Handle text selection
  const handleTextSelection = () => {
    const selection = window.getSelection();
    const selectedText = selection.toString().trim();

    if (selectedText) {
      setSelectedText(selectedText);
    }
  };

  // Copy selected text
  const copySelectedText = () => {
    if (selectedText) {
      navigator.clipboard
        .writeText(selectedText)
        .then(() => {
          setCopySuccess(true);
          message.success("Text copied to clipboard!");
          setTimeout(() => setCopySuccess(false), 2000);
        })
        .catch(() => {
          message.error("Failed to copy text");
        });
    }
  };

  // Handle document selection
  const handleDocumentSelect = (docId) => {
    setSelectedDoc(docId);
    setCurrentPage(1);
    setPdfSearchTerm("");
    setSearchResults([]);
    setCurrentSearchIndex(-1);
    setSelectedText("");
  };

  // Handle image upload for thumbnail
  const handleImageUpload = {
    beforeUpload: (file) => {
      const isImage = file.type.startsWith("image/");
      if (!isImage) {
        message.error("You can only upload image files!");
        return false;
      }

      const isLt5M = file.size / 1024 / 1024 < 5;
      if (!isLt5M) {
        message.error("Image must be smaller than 5MB!");
        return false;
      }

      const imageUrl = URL.createObjectURL(file);
      setUploadedImage({
        file,
        url: imageUrl,
      });

      return false;
    },
  };

  // Handle PDF upload
  const handlePDFUpload = {
    beforeUpload: (file) => {
      const isPDF = file.type === "application/pdf";
      if (!isPDF) {
        message.error("You can only upload PDF files!");
        return false;
      }

      const isLt50M = file.size / 1024 / 1024 < 50;
      if (!isLt50M) {
        message.error("PDF must be smaller than 50MB!");
        return false;
      }

      const pdfUrl = URL.createObjectURL(file);
      setUploadedPDF({
        file,
        url: pdfUrl,
        size: (file.size / 1024 / 1024).toFixed(1) + " MB",
      });

      return false;
    },
  };

  // Handle form submission
  const handleFormSubmit = async (values) => {
    if (!uploadedImage) {
      message.error("Please upload a thumbnail image!");
      return;
    }

    if (!uploadedPDF) {
      message.error("Please upload a PDF file!");
      return;
    }

    try {
      const newDoc = {
        id: `doc-${Date.now()}`,
        title: values.title,
        fileName: uploadedPDF.file.name,
        status: "Processing",
        statusColor: "orange",
        size: uploadedPDF.size,
        pages: 0,
        sections: 0,
        uploadDate: new Date().toISOString().split("T")[0],
        views: 0,
        pdfUrl: uploadedPDF.url,
        thumbnail: uploadedImage.url,
        description: values.description,
      };

      setDocuments((prev) => [newDoc, ...prev]);
      setSelectedDoc(newDoc.id);
      loadPDF(uploadedPDF.url);

      uploadForm.resetFields();
      setUploadedImage(null);
      setUploadedPDF(null);
      setUploadModal(false);

      message.success("Document uploaded successfully!");
    } catch (error) {
      console.error("Upload error:", error);
      message.error("Failed to upload document");
    }
  };

  const breadcrumbs = [
    { label: "Home", href: "/", icon: BarChart3 },
    { label: "Subjects", href: "/subjects", icon: Book },
    { label: selectedSubjectAndUnitWithTopic?.subject?.name, href: "#" },
    { label: selectedSubjectAndUnitWithTopic?.unit?.name, href: "#" },
    { label: selectedSubjectAndUnitWithTopic?.topic?.name, href: "#" },
    { label: "Digital Library", href: "#", current: true },
  ];

  return (
    <>
      <BreadcrumbsShowcase items={breadcrumbs} variant="pill" />

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="">
            <h1 className="text-4xl font-bold text-[#202938] mb-2">
              Topic: {selectedSubjectAndUnitWithTopic?.topic?.name}
            </h1>
            <p className="text-[#202938]/60 text-lg">
              Organize and manage your teaching subjects
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setUploadModal(true)}
              className="inline-flex gap-2 items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 text-base bg-[#0F7490] hover:bg-[#0F7490]/90 text-white focus:ring-[#0F7490]/50 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 "
            >
              <Plus className="w-5 h-5" />
              Add New Digital Library
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-[#0F7490]/10 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-[#0F7490]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#202938]">
                  {documents?.length}
                </p>
                <p className="text-sm text-[#202938]/60">
                  Total Digital Library
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="flex gap-4 min-h-screen bg-gray-50">
        {/* Left Sidebar */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">
              Digital Library
            </h2>
          </div>

          <div className="p-4 border-b border-gray-200">
            <Input
              placeholder="Search documents..."
              prefix={<Search className="w-4 h-4 text-gray-400" />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-50"
            />
          </div>

          <div className="flex-1 overflow-y-auto p-2">
            {documents
              .filter(
                (doc) =>
                  doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  doc.description
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase())
              )
              .map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => handleDocumentSelect(doc.id)}
                  className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all mb-3 border ${
                    selectedDoc === doc.id
                      ? "bg-blue-50 border-blue-200 shadow-sm"
                      : "hover:bg-gray-50 border-transparent hover:shadow-sm"
                  }`}
                >
                  <div className="flex-shrink-0">
                    <img
                      src={doc.thumbnail}
                      alt={doc.title}
                      className="w-16 h-20 object-cover rounded-md shadow-sm"
                      onError={(e) => {
                        e.target.src =
                          "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA2NCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjgwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yOCAzMkg0NlYzNEgyOFYzMlpNMjggMzhINDJWNDBIMjhWMzhaTTI4IDQ0SDQ2VjQ2SDI4VjQ0WiIgZmlsbD0iIzlDQTNBRiIvPgo8L3N2Zz4K";
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm truncate mb-1">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                      {doc.description}
                    </p>

                    <div className="flex items-center gap-2 mb-2">
                      <Badge
                        color={doc.statusColor}
                        text={doc.status}
                        className="text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-1 text-xs text-gray-500 mb-2">
                      <div className="flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        {doc.pages} pages
                      </div>
                      <div>{doc.size}</div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(doc.uploadDate).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {doc.views}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Top Toolbar - Now focusable and handles keyboard navigation */}
          <div
            ref={topbarRef}
            className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between focus:outline-none  "
            tabIndex={0}
            onKeyDown={handleKeyboardNavigation}
            title="Use ← → arrow keys to navigate pages"
          >
            <div className="flex items-center gap-4">
              <Button
                type="text"
                icon={<ChevronLeft className="w-4 h-4" />}
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              />
              <div className="flex items-center gap-2">
                <Input
                  value={currentPage}
                  onChange={(e) => setCurrentPage(Number(e.target.value) || 1)}
                  className="w-12 text-center"
                  size="small"
                />
                <span className="text-sm whitespace-nowrap text-gray-500">
                  of {totalPages || 0}
                </span>
              </div>
              <Button
                type="text"
                icon={<ChevronRight className="w-4 h-4" />}
                disabled={currentPage >= (totalPages || 0)}
                onClick={() =>
                  setCurrentPage(Math.min(totalPages || 0, currentPage + 1))
                }
              />
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Button
                  type="text"
                  icon={<ZoomOut className="w-4 h-4" />}
                  onClick={() => setZoom(Math.max(25, zoom - 25))}
                />
                <Select
                  value={`${zoom}%`}
                  onChange={(value) => setZoom(parseInt(value))}
                  className="w-20"
                  size="small"
                >
                  <Option value="25">25%</Option>
                  <Option value="50">50%</Option>
                  <Option value="75">75%</Option>
                  <Option value="100">100%</Option>
                  <Option value="125">125%</Option>
                  <Option value="150">150%</Option>
                  <Option value="200">200%</Option>
                </Select>
                <Button
                  type="text"
                  icon={<ZoomIn className="w-4 h-4" />}
                  onClick={() => setZoom(Math.min(200, zoom + 25))}
                />
              </div>

              <Button
                type="text"
                icon={<Download className="w-4 h-4" />}
                onClick={() => {
                  if (currentDoc?.pdfUrl) {
                    window.open(currentDoc.pdfUrl, "_blank");
                  }
                }}
              />
            </div>
          </div>

          {/* Selected Text Bar */}
          {selectedText && (
            <div className="bg-blue-50 border-b border-blue-200 px-4 py-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-blue-800">
                  Selected text:
                </span>
                <span className="text-sm text-blue-700 max-w-md truncate">
                  {selectedText}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Tooltip title={copySuccess ? "Copied!" : "Copy text"}>
                  <Button
                    size="small"
                    type={copySuccess ? "primary" : "default"}
                    icon={
                      copySuccess ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )
                    }
                    onClick={copySelectedText}
                  >
                    {copySuccess ? "Copied" : "Copy"}
                  </Button>
                </Tooltip>
                <Button
                  size="small"
                  type="text"
                  icon={<X className="w-4 h-4" />}
                  onClick={() => setSelectedText("")}
                />
              </div>
            </div>
          )}

          {/* PDF Content Area - Now focusable and handles keyboard navigation */}
          <div
            ref={pdfViewerRef}
            className="flex-1 bg-gray-100 p-8 overflow-auto flex justify-center focus:outline-none "
            tabIndex={0}
            onKeyDown={handleKeyboardNavigation}
            title="Click here and use ← → arrow keys to navigate pages"
          >
            <div
              className="bg-white shadow-lg rounded-lg overflow-hidden"
              ref={containerRef}
            >
              {pdfDoc ? (
                <div
                  className="relative"
                  onMouseUp={handleTextSelection}
                  onTouchEnd={handleTextSelection}
                >
                  <canvas ref={canvasRef} className="max-w-full h-auto block" />
                  <div
                    ref={textLayerRef}
                    className="absolute top-0 left-0 right-0 bottom-0 overflow-hidden"
                    style={{
                      fontSize: `${zoom / 100}rem`,
                      lineHeight: 1.0,
                    }}
                  />
                </div>
              ) : (
                <div className="w-full max-w-4xl mx-auto p-8 text-center">
                  <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h2 className="text-xl font-semibold text-gray-700 mb-2">
                    Loading PDF...
                  </h2>
                  <p className="text-gray-500 mb-6">
                    Please wait while the document loads
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Upload Modal */}
        <Modal
          title="Add New Document to Digital Library"
          open={uploadModal}
          onCancel={() => {
            setUploadModal(false);
            uploadForm.resetFields();
            setUploadedImage(null);
            setUploadedPDF(null);
          }}
          footer={null}
          width={800}
        >
          <Form
            form={uploadForm}
            layout="vertical"
            onFinish={handleFormSubmit}
            className="py-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Form.Item
                  label="Document Title"
                  name="title"
                  rules={[
                    { required: true, message: "Please enter document title!" },
                  ]}
                >
                  <Input placeholder="Enter document title" size="large" />
                </Form.Item>

                <Form.Item
                  label="Description"
                  name="description"
                  rules={[
                    { required: true, message: "Please enter description!" },
                  ]}
                >
                  <AntTextArea
                    rows={4}
                    placeholder="Enter document description"
                  />
                </Form.Item>

                <Form.Item label="Thumbnail Image" required>
                  <AntUpload.Dragger
                    {...handleImageUpload}
                    multiple={false}
                    className="upload-area"
                    style={{ height: "120px" }}
                  >
                    {uploadedImage ? (
                      <div className="flex items-center justify-center h-full">
                        <img
                          src={uploadedImage.url}
                          alt="Preview"
                          className="h-16 w-12 object-cover rounded"
                        />
                        <div className="ml-2 text-sm text-green-600">
                          Image selected
                        </div>
                      </div>
                    ) : (
                      <>
                        <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm">Click or drag image here</p>
                        <p className="text-xs text-gray-500">
                          PNG, JPG up to 5MB
                        </p>
                      </>
                    )}
                  </AntUpload.Dragger>
                </Form.Item>
              </div>

              <div>
                <Form.Item label="PDF Document" required>
                  <AntUpload.Dragger
                    {...handlePDFUpload}
                    multiple={false}
                    className="upload-area"
                    style={{ height: "200px" }}
                  >
                    {uploadedPDF ? (
                      <div className="flex flex-col items-center justify-center h-full">
                        <FileText className="w-12 h-12 text-green-500 mb-2" />
                        <p className="text-sm font-medium text-green-600 mb-1">
                          {uploadedPDF.file.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {uploadedPDF.size}
                        </p>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm font-medium">
                          Click or drag PDF file here
                        </p>
                        <p className="text-xs text-gray-500">
                          PDF files up to 50MB
                        </p>
                      </>
                    )}
                  </AntUpload.Dragger>
                </Form.Item>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">
                    Requirements:
                  </h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• PDF format only, max 50MB</li>
                    <li>• Thumbnail image (PNG/JPG, max 5MB)</li>
                    <li>• Descriptive title and summary</li>
                    <li>• Document will be processed for search</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
              <Button
                onClick={() => {
                  setUploadModal(false);
                  uploadForm.resetFields();
                  setUploadedImage(null);
                  setUploadedPDF(null);
                }}
              >
                Cancel
              </Button>
              <button
                className="inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed px-6  text-base bg-[#0F7490] hover:bg-[#0F7490]/90 text-white focus:ring-[#0F7490]/50 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 "
                type="submit"
              >
                Add Document
              </button>
            </div>
          </Form>
        </Modal>
      </div>
    </>
  );
};

export default DigitalLibrary;
