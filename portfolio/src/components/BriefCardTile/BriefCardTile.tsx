import { useEffect, type JSX } from 'react';
import briefCardTile from './briefCardTile.module.css';
import { common } from '../utils/common';
import { usePortfolioModel, usePortfolioSilentModel } from '../Hooks/usePortfolioModel';
import { icons } from '../portfolioIcon/Icons';
import { format, getYear, intervalToDuration, isAfter } from 'date-fns';

import TypeText from '../TypeEffect/TypeText';
import { FadeIn } from '../Animations/FadeIn';
import Button from '../Button/PortfolioButton';
import Icon from '../portfolioIcon/Icon';
import { CommonLoader } from '../utils/CommonCmpnts';

// #region Types

// meta types

type InitialTileFetchType = {
    ID: number;
    Name: string;
    StartDate: Date;
    EndDate?: Date;
};

type InitialCardFetchType = {
    ID: number;
    Header: string;
    SubHeaderID?: number;
    SubHeader?: string;
    Img?: string;
    StartDate?: Date;
    EndDate?: Date;
    SubOptions?: {
        ID: number;
        Name: string;
        Options: {
            ID: number;
            OptionHeader: string;
            StartDate?: Date;
            EndDate?: Date;
        }[];
    }[];
    ExternalLinks?: {
        Url: string;
        Icon?: string;
    };
};

type BulletOption = {
    ID: number;
    Name: string;
    StartDate?: Date;
    EndDate?: Date;
};

type BulletProp = {
    BulletName: string;
    BulletOptions: BulletOption[];
    BulletStyle?: 'dots' | 'linear';
};

type CardProp = {
    ID: number;
    Header: string;
    SubHeaderID?: number;
    SubHeading?: string;
    Img?: string;
    DatePeriod?: string;
    SubOptions?: BulletProp[];
    ExternalLink?: {
        Url: string;
        Icon?: keyof typeof icons;
        OnClick: () => void;
    };
    ShowMore?: {
        OnClick: () => void;
    };
};

// this type is for the TileView component
type PreparedTileProp = {
    SelectedOrgID: number;
    TileView: {
        ID: number;
        Name: string;
        FormattedYear: string;
    };
    OnTileClick: (orgId: number) => void;
};

type TileLayoutProp = {
    ID: number;
    Name: string;
    FormattedYear: string;
};

type BriefCardTileProp = {
    TileOptions: InitialTileFetchType[];
    FocusDefault?: boolean;
    InitiallySelectedTileID?: number;
};

type BriefCardTileLayoutProp = {
    SelectedID: number;
    CardCategory?: string;
    Tiles: TileLayoutProp[];
    LoadCard: (Id: number) => Promise<CardProp>;
    OnChangeSelectedID: (Id: number) => Promise<CardProp>;
};
// #endregion

// #region Data Structure
class BriefCardTile {
    private tiles: BriefCardTileProp = {
        TileOptions: [],
        FocusDefault: true,
    };

    constructor (tileOptions: BriefCardTileProp | null) {
        if (tileOptions) this.tiles = tileOptions;
    }

    get initialTileId() {
        if(this.tiles.TileOptions.length < 1) return 0;

        // if focus default is true initially we are fetching the first tile ID
        if(this.tiles.FocusDefault || !this.tiles.InitiallySelectedTileID) {
            return this.tiles.TileOptions[0].ID;
        } else if (!this.tiles.FocusDefault && this.tiles.InitiallySelectedTileID) {
            const tile = this.tiles.TileOptions.filter(tile => {
                if(tile.ID === this.tiles.InitiallySelectedTileID) return tile.ID;
            });

            if(tile.length > 0) return tile[0].ID;
        }

        return 0;
    }

    prepareTileOptions(tiles: InitialTileFetchType[]): TileLayoutProp[] {
        const preparedTileOptions = tiles.map(tile => {
            const startYearPart = getYear(tile.StartDate);
            let endYear = null;
            if (tile.EndDate) endYear = getYear(tile.EndDate);

            if (endYear) {
                return {
                    ID: tile.ID,
                    Name: tile.Name,
                    FormattedYear: `${startYearPart} - ${endYear}`,
                };
            } else {
                return {
                    ID: tile.ID,
                    Name: tile.Name,
                    FormattedYear: `${startYearPart}`,
                };
            }
        });
        return preparedTileOptions;
    }

    prepareCardOption(card: InitialCardFetchType, additions?: {
        onExternalLinkClick?: () => void;
        OnShowMoreClick?: () => void;
        SubOptionsStyleOrder?: ('dots' | 'linear')[];
    }): CardProp {
        const preparedCardOption: CardProp = {
            ID: 0,
            Header: '',
        };

        preparedCardOption.ID = card.ID;
        preparedCardOption.Header = card.Header;

        if(card.SubHeaderID && card.SubHeader) {
            preparedCardOption.SubHeaderID = card.SubHeaderID;
            preparedCardOption.SubHeading = card.SubHeader;
        }

        if(card.StartDate) {
            preparedCardOption.DatePeriod = this.getDatePeriod({
                StartDate: card.StartDate,
                EndDate: card.EndDate,
            });
        }

        if (card.SubOptions && additions && additions.SubOptionsStyleOrder && additions.SubOptionsStyleOrder.length === card.SubOptions.length) {
            const subOptions: BulletProp[] = card.SubOptions.map((subOption, index) => {
                const bullets: BulletOption[] = subOption.Options.map(option => {
                    return {
                        ID: option.ID,
                        Name: option.OptionHeader,
                        StartDate: option.StartDate,
                        EndDate: option.EndDate,
                    };
                });

                return {
                    BulletName: subOption.Name,
                    BulletOptions: bullets,
                    BulletStyle: additions.SubOptionsStyleOrder ? additions.SubOptionsStyleOrder[index] : 'dots',
                };
            });
            preparedCardOption.SubOptions = subOptions;
        }

        if(card.Img) preparedCardOption.Img = card.Img;

        if(card.ExternalLinks && additions && additions.onExternalLinkClick && card.ExternalLinks.Icon) {
            let icon: keyof typeof icons = 'Browse';
            if(card.ExternalLinks.Icon in icons) icon = card.ExternalLinks.Icon as keyof typeof icons;
            preparedCardOption.ExternalLink = {
                Icon: icon,
                Url: card.ExternalLinks.Url,
                OnClick: additions.onExternalLinkClick,
            };
        }

        if(additions && additions.OnShowMoreClick) {
            preparedCardOption.ShowMore = {
                OnClick: additions.OnShowMoreClick,
            };
        }

        return preparedCardOption;
    }

    private getDatePeriod (latestSubOption: {
        StartDate: Date;
        EndDate?: Date;
    }): string {
        // if the object has an end date
        if (latestSubOption.EndDate && isAfter(latestSubOption.EndDate, latestSubOption.StartDate)) {
            // let's get the difference interval
            const differenceInterval = intervalToDuration({
                start: latestSubOption.StartDate,
                end: latestSubOption.EndDate
            });

            //if the difference is in years
            if (differenceInterval.years && differenceInterval.years > 1) {
                return `${getYear(latestSubOption.StartDate)} - ${getYear(latestSubOption.EndDate)}`;
            }

            //if the difference is in months
            if (differenceInterval.years && differenceInterval.years <= 1) {
                return `${format(latestSubOption.StartDate, 'MMM')}, ${getYear(latestSubOption.StartDate)} - ${format(latestSubOption.EndDate, 'MMM')}`;
            }

            // but only days left
            if (differenceInterval.days && differenceInterval.days < 31) {
                return 'Only few days last long';
            }
        }

        // if the object has no end date
        // this means the still available in that position
        else {
            //let's get the difference interval
            const differenceInterval = intervalToDuration({
                start: latestSubOption.StartDate,
                end: new Date(),
            });

            // if there is a years difference
            if (differenceInterval.years && differenceInterval.years > 1) {
                return `${getYear(latestSubOption.StartDate)} - Present`;
            }

            //if the difference is in months
            if (differenceInterval.months && differenceInterval.months > 1) {
                return `${format(latestSubOption.StartDate, 'MMM')}, ${getYear(latestSubOption.StartDate)} - Present`;
            }

            // but only days left
            if (differenceInterval.days && differenceInterval.days < 31) {
                return 'Just Joined';
            }
        }

        return '';
    }
}
// #endregion

// #region Cmpnts

function TileView(props: PreparedTileProp) {
    const onTileClick = (selectedTileId: number) => props.OnTileClick(selectedTileId);
    if (props.SelectedOrgID === props.TileView.ID) {
        return <div onClick={() => onTileClick(props.TileView.ID)} className={`${briefCardTile['tile-card']} ${briefCardTile.selected}`}>
            <h3>{props.TileView.Name}</h3>
            <p>{props.TileView.FormattedYear}</p>
        </div>;
    } else {
        return <div onClick={() => onTileClick(props.TileView.ID)} className={briefCardTile['tile-card']}>
            <h3>{props.TileView.Name}</h3>
            <p>{props.TileView.FormattedYear}</p>
        </div>;
    }
}

function TileLayout(props: {
    tiles: TileLayoutProp[];
    selectedTileID: number;
    onClick: (id: number) => void;
}) {
    let tempTileView: JSX.Element[] = [];
    const view: JSX.Element[] = [];
    props.tiles.forEach((experience, index) => {
        tempTileView.push(
            <TileView SelectedOrgID={props.selectedTileID} TileView={experience} OnTileClick={props.onClick} />
        );

        if (props.tiles.length > index + 1) {
            tempTileView.push(
                <div className={briefCardTile.border}></div>
            );
        }

        // this condition make sure that the row class will only generate when there are three batches of experiences
        if (((index + 1) % 3 === 0) || (props.tiles.length === (index + 1))) {
            const finalRow = <div key={index} className={briefCardTile['tile-row']}>
                {tempTileView}
            </div>;

            tempTileView = [];
            view.push(finalRow);
        }
    });

    return <div className={briefCardTile['tiles-list']}>
        {view}
    </div>;
}

function BulletView(props: {
    bullets: BulletProp;
}) {
    if(!props.bullets.BulletStyle || props.bullets.BulletStyle === 'dots') {
        const bulletItems = props.bullets.BulletOptions.map(bulletItem => {
            let dateDifference = '';
            if (bulletItem.StartDate) dateDifference = common.pronounceDate(bulletItem.StartDate, bulletItem.EndDate);
            if (dateDifference) {
                return <li key={bulletItem.ID}>{`${bulletItem.Name} (${dateDifference})`}</li>;
            }
            return <li key={bulletItem.ID}>{`${bulletItem.Name}`}</li>;
        });
        return <div className={briefCardTile['bullet-dot-layout']}>
            <h4>{props.bullets.BulletName}</h4>
            <div className={briefCardTile['bullet-dot-list']}>
                <ul>{bulletItems}</ul>
            </div>
        </div>;
    }

    const linearBullets = props.bullets.BulletOptions.map(linearBullet => {
        return <li key={linearBullet.ID} className={briefCardTile['bullet-linear-li']}>{linearBullet.Name}</li>;
    });
    return <div>
        <h4>{props.bullets.BulletName}</h4>
        <div>
            <ul className={briefCardTile['bullet-linear-ul']}>
                {linearBullets}
            </ul>
        </div>
    </div>;
}

function BriefCard(props: {
    Card: CardProp;
}) {
    let bullets: JSX.Element[] = [];
    if(props.Card.SubOptions) {
        bullets = props.Card.SubOptions.map(subOption => <BulletView bullets={subOption} />);
    }

    const BrowseButton = props.Card.ExternalLink && props.Card.ExternalLink.Icon && props.Card.ExternalLink.Url
        ? <div onClick={props.Card.ExternalLink.OnClick} className={briefCardTile['browse-icon']}><Icon icon={props.Card.ExternalLink.Icon} /></div>
        : undefined;
    const ShowMoreButton = props.Card.ShowMore
        ? <Button Type='link' OnButtonClick={props.Card.ShowMore.OnClick} />
        : undefined;
    const FinalShowMoreView =
        BrowseButton || ShowMoreButton ? (
            <div className={briefCardTile['show-more']}>
                {BrowseButton}
                {ShowMoreButton}
            </div>
        ) : null;

    return <div className={briefCardTile['current-view']}>
        {
            props.Card.Img &&
            <div className={briefCardTile['pic']}>
                <img className={briefCardTile.img} src={props.Card.Img} alt="" />
            </div>
        }
        <div className={briefCardTile['card-desc']}>
            <div className={briefCardTile.details}>
                <TypeText Text={props.Card.Header} Font='h1' />
                {
                    props.Card.SubHeading &&
                    <h3>
                        <FadeIn
                            Text={props.Card.SubHeading}
                        />
                    </h3>
                }
                {
                    props.Card.DatePeriod &&
                    <h3>
                        <FadeIn
                            Text={props.Card.DatePeriod}
                        />
                    </h3>
                }
                {bullets}
            </div>
            {FinalShowMoreView}
        </div>
    </div>;
}

function BriefCardTileLayout(props: BriefCardTileLayoutProp) {
    const briefCardSilentModel = usePortfolioSilentModel({
        model: {
            // card timeout required because the selected card has to be loaded after the tiles are rendered
            CardTimeOut: -1,
            SelectedTileID: -1,
        },
    });

    const briefCardModel = usePortfolioModel({
        model: {
            ID: -1,
            Header: '',
        },
        helperAttributes: {
            name: props.CardCategory ?? 'Card',
            fetchFn: () => props.LoadCard(briefCardSilentModel.binders.getValue('SelectedTileID')),
            afterFetchTrig: () => {
                const timeout = briefCardSilentModel.binders.getValue('CardTimeOut');
                if(timeout > 0){
                    clearTimeout(timeout);
                    briefCardSilentModel.binders.setToModel('CardTimeOut', -1);
                }
            },
        },
    });

    const onSelectedTileChanged = (tileID: number) => {
        if (tileID !== briefCardSilentModel.binders.getValue('SelectedTileID')) {
            briefCardSilentModel.binders.setToModel('SelectedTileID', tileID);
            briefCardModel.helpers.fetchModel();
        }
    };

    // preparing the cards
    let cardView = <div className={`${briefCardTile['current-view']} ${briefCardTile['current-null-view']}`}>
        <CommonLoader color='dark' size='small' />
    </div>;
    if (briefCardModel.model.ID > 0) {
        cardView = <BriefCard
            Card={briefCardModel.model}
        />;
    }

    useEffect(() => {
        const timeout = setTimeout(briefCardModel.helpers.doAnInitialFetch, 1000);
        briefCardSilentModel.binders.setToModel('CardTimeOut', timeout);
        briefCardSilentModel.binders.setToModel('SelectedTileID', props.SelectedID);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return <div className={briefCardTile.layout}>
        {cardView}
        <TileLayout tiles={props.Tiles} selectedTileID={briefCardSilentModel.binders.getValue('SelectedTileID')} onClick={onSelectedTileChanged} />
    </div>;
}

// #endregion

export {
    BriefCardTile,
    TileView,
    TileLayout,
    BriefCard,
    BriefCardTileLayout,

    // common backend fetch types
    type InitialTileFetchType,
    type InitialCardFetchType,
};