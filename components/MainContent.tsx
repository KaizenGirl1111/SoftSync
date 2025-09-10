"use client";

import React, {useState} from "react";
import {
  Layout,
  Input,
  Button,
  Card,
  Typography,
  Row,
  Col,
  Space,
  Dropdown,
  Tag,
} from "antd";
import {
  SearchOutlined,
  PaperClipOutlined,
  ThunderboltOutlined,
  DownOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import {
  Search,
  Paperclip,
  Zap,
  Image,
  Lightbulb,
  BarChart3,
  Code,
  Mail,
  Users,
  FileText,
  UserPlus,
  Building2,
  Calendar,
  Target,
  TrendingUp,
  Briefcase,
} from "lucide-react";

const {Content} = Layout;
const {Title, Text, Paragraph} = Typography;

const MainContent = () => {
  const [searchValue, setSearchValue] = useState("");

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const quickActions = [
    {
      key: "research",
      title: "Research",
      description: "AI-powered market research",
      icon: <Search className="w-6 h-6" />,
      color: "blue",
      gradient: "from-blue-500 to-blue-600",
    },
    {
      key: "create-images",
      title: "Create Images",
      description: "Generate visual content",
      icon: <Image className="w-6 h-6" />,
      color: "purple",
      gradient: "from-purple-500 to-purple-600",
    },
    {
      key: "how-to",
      title: "How To",
      description: "Step-by-step guidance",
      icon: <Lightbulb className="w-6 h-6" />,
      color: "green",
      gradient: "from-green-500 to-green-600",
    },
    {
      key: "analyze",
      title: "Analyze",
      description: "Data insights & trends",
      icon: <BarChart3 className="w-6 h-6" />,
      color: "orange",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      key: "code",
      title: "Code",
      description: "Development assistance",
      icon: <Code className="w-6 h-6" />,
      color: "red",
      gradient: "from-red-500 to-red-600",
    },
  ];

  const workspaceActions = [
    {
      key: "create-email",
      title: "Create Group Email",
      icon: <Mail className="w-5 h-5" />,
      description: "Send targeted communications",
    },
    {
      key: "find-people",
      title: "Find People for Project",
      icon: <Users className="w-5 h-5" />,
      description: "Match skills to opportunities",
    },
    {
      key: "analyst-report",
      title: "Generate Analyst Report",
      icon: <FileText className="w-5 h-5" />,
      description: "Comprehensive market analysis",
    },
    {
      key: "add-company",
      title: "Add New Company",
      icon: <Building2 className="w-5 h-5" />,
      description: "Expand your network",
    },
    {
      key: "add-person",
      title: "Add New Person",
      icon: <UserPlus className="w-5 h-5" />,
      description: "Grow your contacts",
    },
    {
      key: "schedule-meeting",
      title: "Schedule Meeting",
      icon: <Calendar className="w-5 h-5" />,
      description: "Coordinate with your team",
    },
  ];

  const recentProjects = [
    {
      name: "Stark Industries Analysis",
      status: "In Progress",
      progress: 75,
      color: "blue",
    },
    {
      name: "Luther Corp Partnership",
      status: "Review",
      progress: 90,
      color: "green",
    },
    {
      name: "S.H.I.E.L.D Integration",
      status: "Planning",
      progress: 25,
      color: "orange",
    },
  ];

  const searchDropdown = {
    items: [
      {
        key: "deepsearch",
        label: (
          <div className="flex items-center space-x-2">
            <Search className="w-4 h-4" />
            <span>DeepSearch</span>
          </div>
        ),
      },
      {
        key: "quicksearch",
        label: (
          <div className="flex items-center space-x-2">
            <Zap className="w-4 h-4" />
            <span>Quick Search</span>
          </div>
        ),
      },
    ],
  };

  const modelDropdown = {
    items: [
      {
        key: "sonnet-2.7",
        label: (
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">S</span>
            </div>
            <span>Sonnet 2.7</span>
          </div>
        ),
      },
    ],
  };

  return (
    <Content className="flex-1 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
      <div className="max-w-7xl mx-auto p-6 lg:p-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Title
            level={1}
            className="mb-4 text-gray-900 text-4xl lg:text-5xl font-bold"
          >
            {getGreeting()}, Kjell.
          </Title>
          <Paragraph className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            How can I help you transform your business today?
          </Paragraph>

          {/* Enhanced Search Bar */}
          <div className="max-w-4xl mx-auto mb-8 px-4">
  <div className="bg-white border-2 border-gray-200 hover:border-blue-300 focus-within:border-blue-500 rounded-2xl shadow-lg p-4">
    {/* Input on top */}
    <input
      type="text"
      placeholder="What do you want to know or accomplish?"
      value={searchValue}
      onChange={(e) => setSearchValue(e.target.value)}
      className="w-full text-base md:text-lg bg-transparent outline-none mb-3"
    />

    {/* Buttons below (inside same input container) */}
    <div className="flex flex-wrap items-center gap-2">
      <Button
        type="text"
        size="small"
        icon={<Paperclip className="w-4 h-4" />}
        className="p-1"
      />
      <Dropdown menu={searchDropdown} placement="bottomRight">
        <Button type="text" size="small" className="text-xs md:text-sm px-2">
          DeepSearch <DownOutlined />
        </Button>
      </Dropdown>
      <Dropdown menu={modelDropdown} placement="bottomRight">
        <Button type="text" size="small" className="flex items-center text-xs md:text-sm px-2">
          <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center mr-1">
            <span className="text-white text-[10px]">S</span>
          </div>
          Sonnet 2.7 <DownOutlined />
        </Button>
      </Dropdown>
    </div>
  </div>
</div>
        </div>

        {/* Quick Actions Grid */}
        <div className="mb-12">
          <Title level={3} className="mb-6 text-gray-900">
            Quick Actions
          </Title>
          <Row gutter={[24, 24]}>
            {quickActions.map((action) => (
              <Col xs={12} sm={8} lg={8} xl={8} key={action.key}>
                <Card
                  hoverable
                  className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white rounded-2xl"
                  bodyStyle={{padding: "32px 24px"}}
                >
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 bg-gradient-to-br ${action.gradient} shadow-lg`}
                  >
                    <div className="text-white">{action.icon}</div>
                  </div>
                  <Title level={5} className="mb-2 text-gray-900">
                    {action.title}
                  </Title>
                  <Text className="text-gray-600 text-sm">
                    {action.description}
                  </Text>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

        {/* Workspace Actions */}
        <div className="mb-12">
          <Title level={3} className="mb-6 text-gray-900">
            Workspace Actions
          </Title>
          <Row gutter={[24, 24]}>
            {workspaceActions.map((action) => (
              <Col xs={24} sm={12} lg={8} key={action.key}>
                <Card
                  hoverable
                  className="border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 rounded-xl bg-white"
                  bodyStyle={{padding: "24px"}}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-100 flex-shrink-0">
                      <div className="text-gray-600">{action.icon}</div>
                    </div>
                    <div className="flex-1">
                      <Title level={5} className="mb-1 text-gray-900">
                        {action.title}
                      </Title>
                      <Text className="text-gray-600 text-sm">
                        {action.description}
                      </Text>
                    </div>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </div>

        {/* Recent Projects */}
        <div className="mb-8">
          <Title level={3} className="mb-6 text-gray-900">
            Recent Projects
          </Title>
          <Row gutter={[24, 24]}>
            {recentProjects.map((project, index) => (
              <Col xs={24} sm={12} lg={8} key={index}>
                <Card
                  className="border border-gray-200 hover:shadow-lg transition-all duration-300 rounded-xl bg-white"
                  bodyStyle={{padding: "24px"}}
                >
                  <div className="flex items-center justify-between mb-3">
                    <Title level={5} className="mb-0 text-gray-900">
                      {project.name}
                    </Title>
                    <Tag color={project.color}>{project.status}</Tag>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div
                      className={`bg-${project.color}-500 h-2 rounded-full transition-all duration-300`}
                      style={{width: `${project.progress}%`}}
                    ></div>
                  </div>
                  <Text className="text-gray-600 text-sm">
                    {project.progress}% Complete
                  </Text>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </div>
    </Content>
  );
};

export default MainContent;
