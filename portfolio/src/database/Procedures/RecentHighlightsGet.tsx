// This SP should return values based on the saved items
// this should consider different values and should give priority to them
// such as recency, relevance, and importance

import { sort } from '../Functions/sort';
import { Tables } from '../Tables/tableExporter';

// as in importance vice,

// any new projects that the user is working on,
// and new promotions happened in the work industry
// then any academic achivements such as research paper publications, new educational milestone startups or any medals

// NOTE: and each and every item should have a photo to consider it as a highlight

/*
This function will be used to get the recent highlights happened in the users life
Created Date: 2026-12-29
*/

type HighlightType = {
    HighlightID: number;
    HighlightHeader: string;
    StartDate: Date;
    EndDate?: Date;
    Status: number;
    BackgroundImg: string;
    OtherParas?: string[];
};

const HighlightProjectsStatus = {
    NotStarted: 1,
    InProgress: 2,
    OnHold: 3,
    Completed: 4,
};

export default async function RecentHighlightsGet(): Promise<HighlightType[]> {
    const returnResult: HighlightType[] = [];

    // let's first look for any projects available
    // only the projects that are having imgblobs are suitable as projects
    // and also they have be an ongoing project or else an ended within one month
    let highlightID = 1; // we cannot have duplicated IDs here because highlightID should be unique. since we are considering multiple tables in here sending the PrimaryID as highlightID may cause conflicts so let's create a unique ID here for every push to the returnResult array

    const projects = (await Tables.Projects()).Pointer.filter(project => project.ImgBlob && (project.EndDate === undefined || (new Date().getTime() - new Date(project.EndDate).getTime()) <= 30 * 24 * 60 * 60 * 1000));

    for(const project of sort(projects, 'EndDate', 'desc').slice(0, 2)) {
        returnResult.push({
            HighlightID: highlightID,
            HighlightHeader: project.ProjectName,
            StartDate: new Date(project.StartDate),
            EndDate: project.EndDate ? new Date(project.EndDate) : undefined,
            Status: decideStatus(project.StartDate, project.EndDate),
            BackgroundImg: project.ImgBlob ?? '',
            OtherParas: project.OtherParas ? project.OtherParas.split(',') : [],
        });
        highlightID++;
    }

    // if the highlights reached its max 2 records then return it
    if (returnResult.length >= 2) return returnResult;

    // now let's focus on the promotions that the user may went through withing 6 months
    const organizationPositions = (await Tables.OrganizationPosition()).Pointer.filter(position => position.StartedDate && !position.EndedDate && (new Date().getTime() - new Date(position.StartedDate).getTime()) <= 6 * 30 * 24 * 60 * 60 * 1000);
    const utlJobPositions = (await Tables.utlJobPosition()).Pointer;
    const organizations = (await Tables.Organization()).Pointer;

    for(const position of sort(organizationPositions, 'StartedDate', 'desc').slice(0, 2 - returnResult.length)) {
        const jobPosition = utlJobPositions.find(job => job.PositionID === position.PositionID)?.Position ?? '';
        const organizationType = organizations.find(org => org.OrganizationID === position.OrganizationID)?.OrganizationTypeID ?? '';
        const organizationImg = organizations.find(org => org.OrganizationID === position.OrganizationID)?.Img ?? '';

        if (!jobPosition || !organizationImg || (!organizationType && organizationType === 2)) continue;
        returnResult.push({
            HighlightID: highlightID,
            HighlightHeader: jobPosition,
            StartDate: position.StartedDate,
            EndDate: position.EndedDate,
            Status: decideStatus(position.StartedDate, position.EndedDate),
            BackgroundImg: organizationImg,
            OtherParas: position.OtherParas ? position.OtherParas.split(',') : [],
        });
        highlightID++;
    }

    if (returnResult.length >= 2) return returnResult;

    // let's go through the academic achievements next
    for (const position of sort(organizationPositions, 'StartedDate', 'desc').slice(0, 2 - returnResult.length)) {
        const jobPosition = utlJobPositions.find(job => job.PositionID === position.PositionID)?.Position ?? '';
        const organizationType = organizations.find(org => org.OrganizationID === position.OrganizationID)?.OrganizationTypeID ?? '';
        const organizationImg = organizations.find(org => org.OrganizationID === position.OrganizationID)?.Img ?? '';

        if (!jobPosition || !organizationImg || (!organizationType && organizationType === 1)) continue;

        returnResult.push({
            HighlightID: highlightID,
            HighlightHeader: jobPosition,
            StartDate: position.StartedDate,
            EndDate: position.EndedDate,
            Status: decideStatus(position.StartedDate, position.EndedDate),
            BackgroundImg: organizationImg,
            OtherParas: position.OtherParas ? position.OtherParas.split(',') : [],
        });
        highlightID++;
    }

    return returnResult;
}

function decideStatus(startDate: Date, endDate?: Date): number {
    const now = new Date().getTime();
    if (!startDate) return HighlightProjectsStatus.NotStarted;
    if (endDate && new Date(endDate).getTime() < now) return HighlightProjectsStatus.Completed;
    return HighlightProjectsStatus.InProgress;
}