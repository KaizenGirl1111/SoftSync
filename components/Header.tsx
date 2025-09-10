'use client'

import React from 'react';
import { Layout, Input, Button, Avatar, Badge, Dropdown, Space } from 'antd';
import { 
  SearchOutlined, 
  BellOutlined, 
  SettingOutlined,
  UserOutlined,
  LogoutOutlined,
  MenuOutlined
} from '@ant-design/icons';
import { Search, Bell, Settings, User, LogOut, Menu } from 'lucide-react';

const { Header: AntHeader } = Layout;

interface HeaderProps {
  onMenuToggle: () => void;
  collapsed: boolean;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle, collapsed }) => {
  const userMenuItems = [
    {
      key: 'profile',
      icon: <User className="w-4 h-4" />,
      label: 'Profile Settings',
    },
    {
      key: 'preferences',
      icon: <Settings className="w-4 h-4" />,
      label: 'Preferences',
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogOut className="w-4 h-4" />,
      label: 'Sign Out',
      danger: true,
    },
  ];

  return (
    <AntHeader className="bg-white border-b border-gray-200 px-6 flex items-center justify-between shadow-sm sticky top-0 z-50">
      <div className="flex items-center space-x-4">
        <Button
          type="text"
          icon={<Menu className="w-5 h-5" />}
          onClick={onMenuToggle}
          className="lg:hidden"
        />
        
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
            <div className="w-5 h-5 bg-white rounded-lg flex items-center justify-center">
              <div className="w-2 h-2 bg-blue-600 rounded-sm"></div>
            </div>
          </div>
          <span className="text-xl font-bold text-gray-900 hidden sm:block">SoftSync</span>
        </div>
      </div>

      <div className="flex-1 max-w-2xl mx-8 hidden md:block">
        <Input
          placeholder="Search anything..."
          prefix={<Search className="w-4 h-4 text-gray-400" />}
          className="rounded-full border-gray-200 hover:border-blue-300 focus:border-blue-500"
          size="large"
        />
      </div>

      <div className="flex items-center space-x-3">
        <Button
          type="text"
          icon={<Search className="w-5 h-5" />}
          className="md:hidden"
        />
        
        <Badge count={3} size="small">
          <Button
            type="text"
            icon={<Bell className="w-5 h-5" />}
            className="hover:bg-gray-100"
          />
        </Badge>

        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
          <div className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 rounded-lg p-2 transition-colors">
            <Avatar size="small" className="bg-blue-500">
              KT
            </Avatar>
            <div className="hidden sm:block">
              <div className="text-sm font-medium text-gray-900">Kjell Treidat</div>
              <div className="text-xs text-gray-500">Admin</div>
            </div>
          </div>
        </Dropdown>
      </div>
    </AntHeader>
  );
};

export default Header;