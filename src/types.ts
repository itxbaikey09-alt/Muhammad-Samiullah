export interface InquiryData {
  name: string;
  email: string;
  phone: string;
  serviceType: 'elife' | 'postpaid' | 'prepaid' | 'business' | 'devices';
  message: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  tag?: string;
}
