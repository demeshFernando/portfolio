import { BriefCardTile, BriefCardTileLayout, type InitialCardFetchType, type InitialTileFetchType } from '../../components/BriefCardTile/BriefCardTile';
import { usePortfolioSilentModel } from '../../components/Hooks/usePortfolioModel';
import usePortfolioCollection from '../../components/Hooks/usePortfolioCollection';

import HeaderText from '../../components/HeaderText/HeaderText';
import { useEffect } from 'react';
import { common } from '../../components/utils/common';
import { HomeAPI } from '../../controllers/HomeController';

// #region types

async function fetchAcademics(): Promise<InitialTileFetchType[]> {
    return await HomeAPI.academicsGet({ maxRows: 3 });
}

async function fetchSelectedAcademic(Id: number): Promise<InitialCardFetchType> {
    return await HomeAPI.academicGet(Id);
}

// #endregion

// #region Layout
export default function AcademicLevel() {
    const academicSilentModel = usePortfolioSilentModel({
        model: {
            SelectedAcademicID: 0,
            BriefCardTile: new BriefCardTile(null),
        }
    });

    const academicsList = usePortfolioCollection({
        collection: null,
        helperAttributes: {
            name: 'Academics',
            fetchFn: fetchAcademics,
        },
    });

    const fetchSelectedAcademy = async (Id: number) => {
        const briefCardTile = academicSilentModel.binders.getValue('BriefCardTile');
        const academy = await common.fetchModel(() => fetchSelectedAcademic(Id));
        return briefCardTile.prepareCardOption(academy, {
            SubOptionsStyleOrder: ['dots']
        });
    };

    useEffect(() => {
        academicsList.helpers.doAnInitialFetch();
    }, [academicsList.helpers]);

    // if we have the academy then load the component
    let Academy = <></>;
    if (academicsList.collection && academicsList.collection.length > 0) {
        academicSilentModel.binders.setToModel('BriefCardTile', new BriefCardTile({
            TileOptions: academicsList.collection,
        }));
        const briefCardTile = academicSilentModel.binders.getValue('BriefCardTile');
        academicSilentModel.binders.setToModel('SelectedAcademicID', briefCardTile.initialTileId);

        Academy = <BriefCardTileLayout
            Tiles={briefCardTile.prepareTileOptions(academicsList.collection)}
            SelectedID={academicSilentModel.binders.getValue('SelectedAcademicID')}
            LoadCard={fetchSelectedAcademy}
            OnChangeSelectedID={fetchSelectedAcademy}
        />;
    }

    if (academicsList.collection && academicsList.collection.length === 0) {
        return common.nullOrEmptyViewHolder(academicsList.helpers.nullOrEmptyViewHolderAttributes);
    }

    return <>
        <HeaderText title='Academic Achievements' alignment='middle' />
        {Academy}
    </>;
}
// #endregion