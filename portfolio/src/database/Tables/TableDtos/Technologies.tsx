import { Table } from '../tableExporter';

const TechnologyTable = new Table('utlTechnology', {
    TechnologyID: {
        ColumnName: 'TechnologyID',
        DataType: 'int',
        IsPrimaryKey: true,
        IsIdentityColumn: true
    },
    Technology: {
        ColumnName: 'Technology',
        DataType: 'string',
        IsRequired: true
    },
    StartDate: {
        ColumnName: 'StartDate',
        DataType: 'dateTime',
        IsRequired: true
    },
    EndDate: {
        ColumnName: 'EndDate',
        DataType: 'dateTime',
        IsRequired: false
    },
    Description: {
        ColumnName: 'Description',
        DataType: 'string',
        IsRequired: true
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
TechnologyTable.BulkAdd = [
    {
        TechnologyID: 1,
        Technology: 'Web Development',
        StartDate: new Date('2016-01-01'),
        Description: 'Started Developing web applications since the experience I got while pursuing the diploma in DITEC at ESOFT Metro campus and right now continuing to enhance my skills in web development',
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyID: 2,
        Technology: 'C#',
        StartDate: new Date('2016-01-01'),
        Description: 'Started learning C# since the experience I got while pursuing the diploma in DITEC at ESOFT Metro campus and right now continuing to enhance my skills in C# and relevant technologies',
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyID: 3,
        Technology: '.NET',
        StartDate: new Date('2016-01-01'),
        Description: 'Started learning .NET since the experience I got while pursuing the diploma in DITEC at ESOFT Metro campus and right now continuing to enhance my skills in .NET and relevant technologies',
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyID: 4,
        Technology: 'ASP.NET',
        StartDate: new Date('2016-01-01'),
        Description: 'Started learning ASP.NET since the experience I got while pursuing the Degree in Software Engineering at NSBM and right now continuing to enhance my skills in the particular area',
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyID: 5,
        Technology: 'React',
        StartDate: new Date('2021-01-01'),
        Description: 'Started developing the learning react while at the campus(NSBM) and also learning the skill',
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    },
    {
        TechnologyID: 6,
        Technology: 'Dealing with Customers',
        StartDate: new Date('2020-01-01'),
        Description: 'Learned to maintain customer skill while at Breascia grameen while dealing with clients and the loans. also aquired a good understanding of customer relationship management during my internship period and continue to develop these skills',
        DateInserted: new Date('2026-12-27'),
        DateUpdated: new Date('2026-12-27'),
    }
];

export const TechnologyColumnNames = TechnologyTable.ColumnNames;
export const Technology = TechnologyTable.Rows;