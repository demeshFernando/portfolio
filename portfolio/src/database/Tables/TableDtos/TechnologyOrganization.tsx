import { Table } from '../tableExporter';

const TechnologyOrganizationTable = new Table('TechnologyOrganization', {
    TechnologyOrganizationID: {
        ColumnName: 'TechnologyOrganizationID',
        DataType: 'int',
        IsPrimaryKey: true,
        IsIdentityColumn: true
    },
    TechnologyID: {
        ColumnName: 'TechnologyID',
        DataType: 'int',
            IsRequired: true,
            BindToTable: {
                TableName: 'utlTechnology',
                ColumnName: 'TechnologyID',
                DeleteOnCascade: true,
            },
    },
    OrganizationID: {
        ColumnName: 'OrganizationID',
        DataType: 'int',
        IsRequired: true,
        BindToTable: {
            TableName: 'utlOrganization',
            ColumnName: 'OrganizationID',
            DeleteOnCascade: true,
        },
    },
    DateInserted: {
        ColumnName: 'DateInserted',
        DataType: 'dateTime',
        IsRequired: true
    },
    DateUpdated: {
        ColumnName: 'DateUpdated',
        DataType: 'dateTime',
        IsRequired: true
    },
});
TechnologyOrganizationTable.BulkAdd = [
    {
        TechnologyOrganizationID: 1,
        TechnologyID: 6,
        OrganizationID: 1,
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyOrganizationID: 2,
        TechnologyID: 2,
        OrganizationID: 2,
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyOrganizationID: 3,
        TechnologyID: 3,
        OrganizationID: 2,
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyOrganizationID: 4,
        TechnologyID: 4,
        OrganizationID: 2,
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyOrganizationID: 5,
        TechnologyID: 5,
        OrganizationID: 2,
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyOrganizationID: 6,
        TechnologyID: 1,
        OrganizationID: 3,
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyOrganizationID: 7,
        TechnologyID: 2,
        OrganizationID: 3,
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyOrganizationID: 8,
        TechnologyID: 3,
        OrganizationID: 3,
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyOrganizationID: 9,
        TechnologyID: 4,
        OrganizationID: 3,
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyOrganizationID: 10,
        TechnologyID: 5,
        OrganizationID: 3,
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyOrganizationID: 11,
        TechnologyID: 1,
        OrganizationID: 3,
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    }
];

export const TechnologyOrganizationColumnNames = TechnologyOrganizationTable.ColumnNames;
export const TechnologyOrganization = TechnologyOrganizationTable.Rows;