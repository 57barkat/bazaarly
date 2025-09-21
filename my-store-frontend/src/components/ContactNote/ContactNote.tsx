'use client';

import React from 'react';
import { HiOutlineMail } from 'react-icons/hi';

const ContactNote: React.FC = () => {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'support@example.com';

  return (
    <p className="text-sm text-gray-500 mt-2 text-center whitespace ">
      If you would like to register your store as a technician, please contact us at{' '}
      <a
        href={`mailto:${contactEmail}`}
        className="text-blue-500 hover:underline inline-flex items-center gap-1"
      >
        <HiOutlineMail className="w-4 h-4" />
        {contactEmail}
      </a>
    </p>
  );
};

export default ContactNote;
