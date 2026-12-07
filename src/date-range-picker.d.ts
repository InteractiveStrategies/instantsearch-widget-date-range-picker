
import { RangeConnectorParams, RangeRenderState } from 'instantsearch.js/es/connectors/range/connectRange';
import type { WidgetRenderState } from 'instantsearch.js/es/types';

export type DateRangePickerWidgetParams = {
  /**
   * Valid CSS Selector as a string or DOMElement.
   */
  container: string | HTMLElement;
  /**
   * Name of the attribute for faceting.
   */
  attribute: string;
  /**
   * Minimal slider value, default to automatically computed from the result set.
   */
  min?: number;
  /**
   * Maximal slider value, defaults to automatically computed from the result set.
   */
  max?: number;
  /**
   * Prefix of the pickers' ids (`<prefix>1`, `<prefix>2`), defaults to `date`. Set it per
   * widget instance when more than one is on a page, so the ids stay unique.
   */
  idPrefix?: string;
  /**
   * The pickers' labels, default to "From" and "To".
   */
  labels?: {
    from?: string;
    to?: string;
  };
};

export type DateRangePickerWidgetDescription = {
  $$type: 'ais.dateRangePicker';
  renderState: RangeRenderState;
  indexRenderState: {
    dateRangePicker: {
      [attribute: string]: WidgetRenderState<RangeRenderState, RangeConnectorParams>;
    };
  };
  indexUiState: {
    dateRangePicker: {
      [attribute: string]: string;
    };
  };
};

export type DateRangePickerConnector = Connector<
  DateRangePickerWidgetDescription,
  DateRangePickerWidgetParams
>;

/*
 * Renderer type, constructed from the Renderer and Connector parameters
 */
export type DateRangePickerRenderer = (
  widgetParams: DateRangePickerWidgetParams
) => {
  render: Renderer<
    DateRangePickerWidgetDescription['renderState'],
    DateRangePickerConnector
  >;
  dispose: () => void;
};