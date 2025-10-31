import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create Users first
  const user1 = await prisma.user.upsert({
    where: { user_fusionID: 'af79a0bc-64c5-4830-912b-56f8c91b05de' },
    update: {},
    create: {
      user_fusionID: 'af79a0bc-64c5-4830-912b-56f8c91b05de',
    },
  });

  const user2 = await prisma.user.upsert({
    where: { user_fusionID: '8f046431-d740-4cce-afb5-338dafacc00b' },
    update: {},
    create: {
      user_fusionID: '8f046431-d740-4cce-afb5-338dafacc00b',
    },
  });

  // Create User Properties
  const property1 = await prisma.user_property.create({
    data: {
      user_id: user1.user_fusionID,
      property_address: '123 Collins Street',
      property_suburb: 'Melbourne',
      property_state: 'VIC',
      property_postcode: '3000',
      property_type: 'House',
      property_nickname: 'Main House',
      property_is_primary: true,
      // TODO: Add property_use field when Prisma client is regenerated
      // property_use: 'OwnerOccupied',
    },
  });

  const property2 = await prisma.user_property.create({
    data: {
      user_id: user2.user_fusionID,
      property_address: '456 George Street',
      property_suburb: 'Sydney',
      property_state: 'NSW',
      property_postcode: '2000',
      property_type: 'Apartment',
      property_nickname: 'City Apartment',
      property_is_primary: true,
      // TODO: Add property_use field when Prisma client is regenerated
      // property_use: 'OwnerOccupied',
    },
  });

  // Create Tag Categories
  const plumbingCategory = await prisma.trade_tag_category.upsert({
    where: { tag_category_name: 'Plumbing' },
    update: {},
    create: {
      tag_category_name: 'Plumbing',
      tag_category_description: 'Plumbing and water systems',
      tag_category_color: '#2196F3',
      tag_category_icon: 'plumbing',
      tag_category_sort_order: 1,
    },
  });

  const electricalCategory = await prisma.trade_tag_category.upsert({
    where: { tag_category_name: 'Electrical' },
    update: {},
    create: {
      tag_category_name: 'Electrical',
      tag_category_description: 'Electrical systems and installations',
      tag_category_color: '#FF9800',
      tag_category_icon: 'electrical',
      tag_category_sort_order: 2,
    },
  });

  // Create Trade Tags
  const commercialPlumbingTag = await prisma.trade_tag.upsert({
    where: {
      tag_category_id_tag_name: {
        tag_category_id: plumbingCategory.tag_category_id,
        tag_name: 'Commercial',
      },
    },
    update: {},
    create: {
      tag_category_id: plumbingCategory.tag_category_id,
      tag_name: 'Commercial',
      tag_description: 'Commercial plumbing services',
      tag_is_primary: true,
      tag_sort_order: 1,
    },
  });

  const residentialPlumbingTag = await prisma.trade_tag.upsert({
    where: {
      tag_category_id_tag_name: {
        tag_category_id: plumbingCategory.tag_category_id,
        tag_name: 'Residential',
      },
    },
    update: {},
    create: {
      tag_category_id: plumbingCategory.tag_category_id,
      tag_name: 'Residential',
      tag_description: 'Residential plumbing services',
      tag_is_primary: true,
      tag_sort_order: 2,
    },
  });

  const inspectionsTag = await prisma.trade_tag.upsert({
    where: {
      tag_category_id_tag_name: {
        tag_category_id: plumbingCategory.tag_category_id,
        tag_name: 'Inspections',
      },
    },
    update: {},
    create: {
      tag_category_id: plumbingCategory.tag_category_id,
      tag_name: 'Inspections',
      tag_description: 'Plumbing inspections and compliance',
      tag_is_primary: false,
      tag_sort_order: 3,
    },
  });

  const commercialElectricalTag = await prisma.trade_tag.upsert({
    where: {
      tag_category_id_tag_name: {
        tag_category_id: electricalCategory.tag_category_id,
        tag_name: 'Commercial',
      },
    },
    update: {},
    create: {
      tag_category_id: electricalCategory.tag_category_id,
      tag_name: 'Commercial',
      tag_description: 'Commercial electrical services',
      tag_is_primary: true,
      tag_sort_order: 1,
    },
  });

  // Create Trade Companies
  const company1 = await prisma.trade_company.upsert({
    where: { company_fusion_applicationID: '04594de6-a2ce-4e9a-a3f7-f76a3dd59300' },
    update: {},
    create: {
      company_fusion_applicationID: '04594de6-a2ce-4e9a-a3f7-f76a3dd59300',
      company_ownerID: 'af79a0bc-64c5-4830-912b-56f8c91b05de',
    },
  });

  const company2 = await prisma.trade_company.upsert({
    where: { company_fusion_applicationID: '819335c9-089a-4d38-a40f-5964d8a470b4' },
    update: {},
    create: {
      company_fusion_applicationID: '819335c9-089a-4d38-a40f-5964d8a470b4',
      company_ownerID: '8f046431-d740-4cce-afb5-338dafacc00b',
    },
  });

  // Create Company Info
  await prisma.trade_company_info.upsert({
    where: { company_info_abn: '12345678901' },
    update: {},
    create: {
      company_info_companyID: company1.company_fusion_applicationID,
      company_info_abn: '12345678901',
      company_info_entity_name: 'ABC Plumbing Services Pty Ltd',
      company_info_trading_name: 'ABC Plumbing',
      company_info_address: '123 Main Street',
      company_info_suburb: 'Melbourne',
      company_info_state: 'VIC',
      company_info_postcode: '3000',
      company_info_public_phone: '+61 3 9123 4567',
      company_info_website: 'https://abcplumbing.com.au',
      company_info_email: 'info@abcplumbing.com.au',
      company_trading_distance_km: 50,
      company_trading_distance_from_postcode: 3000,
      company_info_socials: {
        facebook: 'https://facebook.com/abcplumbing',
        instagram: '@abcplumbing'
      },
    },
  });

  await prisma.trade_company_info.upsert({
    where: { company_info_abn: '98765432101' },
    update: {},
    create: {
      company_info_companyID: company2.company_fusion_applicationID,
      company_info_abn: '98765432101',
      company_info_entity_name: 'XYZ Electrical Solutions Pty Ltd',
      company_info_trading_name: 'XYZ Electrical',
      company_info_address: '456 Electric Avenue',
      company_info_suburb: 'Sydney',
      company_info_state: 'NSW',
      company_info_postcode: '2000',
      company_info_public_phone: '+61 2 9876 5432',
      company_info_website: 'https://xyzelectrical.com.au',
      company_info_email: 'contact@xyzelectrical.com.au',
      company_trading_distance_km: 75,
      company_trading_distance_from_postcode: 2000,
      company_info_socials: {
        linkedin: 'https://linkedin.com/company/xyz-electrical',
        website: 'https://xyzelectrical.com.au'
      },
    },
  });

  // Create Authorized Representatives
  await prisma.trade_company_authorised_representative.create({
    data: {
      representative_companyID: company1.company_fusion_applicationID,
      representative_first_name: 'John',
      representative_last_name: 'Smith',
      representative_email: 'john.smith@abcplumbing.com.au',
      representative_phone: '+61 403 123 456',
      representative_position: 'Director',
      representative_is_primary: true,
      representative_notes: 'Licensed plumber with 15 years experience',
    },
  });

  await prisma.trade_company_authorised_representative.create({
    data: {
      representative_companyID: company2.company_fusion_applicationID,
      representative_first_name: 'Sarah',
      representative_last_name: 'Johnson',
      representative_email: 'sarah.johnson@xyzelectrical.com.au',
      representative_phone: '+61 404 987 654',
      representative_position: 'Managing Director',
      representative_is_primary: true,
      representative_notes: 'Level A electrician, fully licensed',
    },
  });

  // Create Documents
  await prisma.trade_company_documents.create({
    data: {
      document_companyID: company1.company_fusion_applicationID,
      document_type: 'ABN',
      document_expiry: new Date('2025-12-31'),
      document_approved_date: new Date('2024-01-15'),
      document_approved_by: 'System Admin',
      document_url: 'https://documents.abcplumbing.com.au/abn-certificate.pdf',
      document_filename: 'abn-certificate.pdf',
      document_metadata: {
        fileSize: '2.3MB',
        uploadedBy: 'john.smith@abcplumbing.com.au',
        documentNumber: 'ABN12345678901'
      },
      document_notes: 'Current ABN certificate',
      document_status: 1,
      document_is_public: true,
    },
  });

  await prisma.trade_company_documents.create({
    data: {
      document_companyID: company2.company_fusion_applicationID,
      document_type: 'BUSINESS_LICENSE',
      document_expiry: new Date('2026-06-30'),
      document_approved_date: new Date('2024-02-20'),
      document_approved_by: 'Compliance Officer',
      document_url: 'https://documents.xyzelectrical.com.au/electrical-license.pdf',
      document_filename: 'electrical-license.pdf',
      document_metadata: {
        fileSize: '1.8MB',
        uploadedBy: 'sarah.johnson@xyzelectrical.com.au',
        licenseNumber: 'EL123456'
      },
      document_notes: 'Electrical contractor license',
      document_status: 1,
      document_is_public: false,
    },
  });

  // Create Portfolio Items
  await prisma.trade_company_portfolio.create({
    data: {
      portfolio_companyID: company1.company_fusion_applicationID,
      portfolio_title: 'Commercial Office Building - Plumbing Installation',
      portfolio_description: 'Complete plumbing installation for 5-story office building including hot water systems, drainage, and fire sprinklers',
      portfolio_url: 'https://abcplumbing.com.au/projects/office-building-2024',
      portfolio_json: {
        images: [
          'https://images.abcplumbing.com.au/project1/before.jpg',
          'https://images.abcplumbing.com.au/project1/progress.jpg',
          'https://images.abcplumbing.com.au/project1/completed.jpg'
        ],
        projectValue: 85000,
        duration: '6 weeks',
        clientTestimonial: 'Excellent work, completed on time and within budget'
      },
      portfolio_metadata: {
        category: 'Commercial',
        completionDate: '2024-03-15',
        projectValue: 85000,
        clientName: 'Melbourne Commercial Properties',
        featured: true
      },
    },
  });

  await prisma.trade_company_portfolio.create({
    data: {
      portfolio_companyID: company2.company_fusion_applicationID,
      portfolio_title: 'Industrial Warehouse - Electrical Upgrade',
      portfolio_description: 'Complete electrical system upgrade for manufacturing facility including 3-phase power, LED lighting retrofit, and safety systems',
      portfolio_url: 'https://xyzelectrical.com.au/projects/warehouse-upgrade-2024',
      portfolio_json: {
        images: [
          'https://images.xyzelectrical.com.au/project1/electrical-panel.jpg',
          'https://images.xyzelectrical.com.au/project1/led-installation.jpg',
          'https://images.xyzelectrical.com.au/project1/completed-facility.jpg'
        ],
        projectValue: 120000,
        duration: '8 weeks',
        energySavings: '40% reduction in power consumption'
      },
      portfolio_metadata: {
        category: 'Industrial',
        completionDate: '2024-04-20',
        projectValue: 120000,
        clientName: 'Sydney Manufacturing Co',
        featured: true,
        certifications: ['Level A Electrical', 'Industrial Safety Compliance']
      },
    },
  });

  // Create Company Tags
  await prisma.trade_company_tags.create({
    data: {
      company_id: company1.company_fusion_applicationID,
      tag_category_id: plumbingCategory.tag_category_id,
      tag_id: commercialPlumbingTag.tag_id,
      company_tag_is_primary: true,
      company_tag_experience_years: 8,
      company_tag_certification: 'Licensed Plumber VIC',
      company_tag_notes: 'Specializes in commercial plumbing installations',
    },
  });

  await prisma.trade_company_tags.create({
    data: {
      company_id: company1.company_fusion_applicationID,
      tag_category_id: plumbingCategory.tag_category_id,
      tag_id: residentialPlumbingTag.tag_id,
      company_tag_is_primary: false,
      company_tag_experience_years: 12,
      company_tag_certification: 'Licensed Plumber VIC',
      company_tag_notes: 'Also provides residential services',
    },
  });

  await prisma.trade_company_tags.create({
    data: {
      company_id: company2.company_fusion_applicationID,
      tag_category_id: electricalCategory.tag_category_id,
      tag_id: commercialElectricalTag.tag_id,
      company_tag_is_primary: true,
      company_tag_experience_years: 10,
      company_tag_certification: 'Level A Electrician NSW',
      company_tag_notes: 'Industrial and commercial electrical specialist',
    },
  });

  // Create User Work Orders
  const workorder1 = await prisma.user_workorder.create({
    data: {
      user_id: user1.user_fusionID,
      property_id: property1.user_property_id,
      workorder_id: 'WO-2024-001',
      workorder_title: 'Kitchen Sink Leak Repair',
      workorder_description: 'Kitchen sink has been leaking under the cabinet for the past week. Water damage is starting to show on the cabinet floor.',
      workorder_status: 'BID',
      workorder_priority: 3,
      workorder_due_date: new Date('2024-11-01'),
      workorder_images: {
        images: [
          'https://images.example.com/workorder1/leak1.jpg',
          'https://images.example.com/workorder1/damage.jpg'
        ],
        notes: 'Images show leak location and water damage'
      },
    },
  });

  const workorder2 = await prisma.user_workorder.create({
    data: {
      user_id: user2.user_fusionID,
      property_id: property2.user_property_id,
      workorder_id: 'WO-2024-002',
      workorder_title: 'Power Outlet Installation',
      workorder_description: 'Need 3 additional power outlets installed in the living room for entertainment system setup.',
      workorder_status: 'PENDING',
      workorder_priority: 1,
      workorder_due_date: new Date('2024-10-25'),
      workorder_images: {
        images: [
          'https://images.example.com/workorder2/room.jpg',
          'https://images.example.com/workorder2/layout.jpg'
        ],
        notes: 'Room layout and desired outlet locations'
      },
    },
  });

  // Create Work Order Bids
  await prisma.workorder_bids.create({
    data: {
      workorder_id: workorder1.user_workorder_id,
      company_id: company1.company_fusion_applicationID,
      bid_amount: 350.00,
      bid_description: 'Replace kitchen sink drain assembly and repair cabinet water damage. Includes parts and 2-year warranty.',
      bid_status: 'PENDING',
    },
  });

  await prisma.workorder_bids.create({
    data: {
      workorder_id: workorder2.user_workorder_id,
      company_id: company2.company_fusion_applicationID,
      bid_amount: 850.00,
      bid_description: 'Install 3x GPO outlets with USB charging capabilities. Includes cable runs and wall patching. All work to AS/NZS 3000 standards.',
      bid_status: 'OPEN',
    },
  });

  console.log('✅ Seed completed successfully!');
  console.log(`Created users: ${user1.user_fusionID}, ${user2.user_fusionID}`);
  console.log(`Created companies: ${company1.company_fusion_applicationID}, ${company2.company_fusion_applicationID}`);
  console.log(`Created work orders: ${workorder1.workorder_id}, ${workorder2.workorder_id}`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });