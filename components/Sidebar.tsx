'use client'

import React from 'react';
import { Layout, Menu, Badge, Divider, MenuProps } from 'antd';
import {
  HomeOutlined,
  BellOutlined,
  TeamOutlined,
  BankOutlined,
  FolderOutlined,
  FileTextOutlined,
  CheckSquareOutlined,
  CalendarOutlined,
  BarChartOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { 
  Home, 
  Bell, 
  Users, 
  Building2, 
  Folder, 
  FileText, 
  CheckSquare, 
  Calendar,
  BarChart3,
  Settings,
  Zap
} from 'lucide-react';

const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onCollapse }) => {
  const menuItems: MenuProps['items'] = [
    {
      key: 'dashboard',
      icon: <Home className="w-4 h-4" />,
      label: 'Dashboard',
    },
    {
      key: 'notifications',
      icon: (
        <Badge count={5} size="small" offset={[4, -4]}>
          <Bell className="w-4 h-4" />
        </Badge>
      ),
      label: 'Notifications',
    },
    {
      type: 'divider',
    },
    {
      key: 'workspace',
      label: 'Workspace',
      type: 'group',
      children: [
        {
          key: 'people',
          icon: <Users className="w-4 h-4" />,
          label: 'People',
        },
        {
          key: 'companies',
          icon: <Building2 className="w-4 h-4" />,
          label: 'Companies',
        },
        {
          key: 'deals',
          icon: <FileText className="w-4 h-4" />,
          label: 'Deals',
        },
        {
          key: 'tasks',
          icon: <CheckSquare className="w-4 h-4" />,
          label: 'Tasks',
        },
        {
          key: 'folders',
          icon: <Folder className="w-4 h-4" />,
          label: 'Folders',
        },
      ],
    },
    {
      type: 'divider',
    },
    {
      key: 'analytics',
      label: 'Analytics',
      type: 'group',
      children: [
        {
          key: 'reports',
          icon: <BarChart3 className="w-4 h-4" />,
          label: 'Reports',
        },
        {
          key: 'insights',
          icon: <Zap className="w-4 h-4" />,
          label: 'AI Insights',
        },
      ],
    },
  ];

  const bottomMenuItems = [
    {
      key: 'calendar',
      icon: <Calendar className="w-4 h-4" />,
      label: 'Calendar',
    },
    {
      key: 'settings',
      icon: <Settings className="w-4 h-4" />,
      label: 'Settings',
    },
  ];

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      width={280}
      collapsedWidth={80}
      theme="light"
      className="border-r border-gray-200 shadow-sm bg-white"
      breakpoint="lg"
      trigger={null}
    >
      <div className="h-full flex flex-col">
        {/* Today's Date Widget */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <div className="text-white font-bold text-lg">
                {new Date().getDate()}
              </div>
            </div>
            {!collapsed && (
              <div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">
                  {new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </div>
                <div className="text-sm font-medium text-gray-900">
                  {new Date().toLocaleDateString('en-US', { weekday: 'long' })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Menu */}
        <div className="flex-1 overflow-y-auto">
          <Menu
            mode="inline"
            defaultSelectedKeys={['dashboard']}
            items={menuItems}
            className="border-0 bg-transparent"
          />
        </div>

        {/* Bottom Menu */}
        <div className="border-t border-gray-100">
          <Menu
            mode="inline"
            items={bottomMenuItems}
            className="border-0 bg-transparent"
          />
        </div>

        {/* User Status */}
        {!collapsed && (
          <div className="p-4 border-t border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">Online</div>
                <div className="text-xs text-gray-500">All systems operational</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Sider>
  );
};

export default Sidebar;