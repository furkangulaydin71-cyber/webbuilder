export interface ComponentItem {
  id: string;
  type?: string;
  name: string;
  desc: string;
  icon: string;
  category: string;
  isNew?: boolean;
  isPro?: boolean;
  isHot?: boolean;
}

export interface BuilderComponent {
  id: string;
  type: string;
  htmlContent: string;
  style: any;
  customProps: {
    startDateTime?: string;
    endDateTime?: string;
    countdownActive?: boolean;
    imageHidden?: boolean;
    imageOpacity?: number;
    imageBlur?: number;
    imageContrast?: number;
    imageBrightness?: number;
    imageUrl?: string;
    videoUrl?: string;
    primaryLinkUrl?: string;
    primaryLinkTarget?: string;
    tabLabels?: string[];
    tabContent?: string;
    tabActiveIndex?: number;
    liveClockActive?: boolean;
    scale?: number;
    rotate?: number;
  };
}

export interface SavedProject {
  name: string;
  timestamp: number;
  components: BuilderComponent[];
  dateString: string;
}
