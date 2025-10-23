// Part of SourceAFIS for TypeScript: Port do SourceAFIS para TypeScript/Node.js

import { DoubleMatrix } from '../primitives/DoubleMatrix';
import { BlockMap } from '../primitives/BlockMap';
import { FeatureTemplate } from '../templates/FeatureTemplate';
import { SkeletonType } from '../features/SkeletonType';
import { Parameters } from '../configuration/Parameters';
import { TransparencySink } from '../transparency/TransparencySink';
import { ImageResizer } from './ImageResizer';
import { LocalHistograms } from './LocalHistograms';
import { SegmentationMask } from './SegmentationMask';
import { ImageEqualization } from './ImageEqualization';
import { BlockOrientations } from './BlockOrientations';
import { OrientedSmoothing } from './OrientedSmoothing';
import { BinarizedImage } from './BinarizedImage';
import { Skeletons } from './skeletons/Skeletons';
import { MinutiaCollector } from './minutiae/MinutiaCollector';
import { InnerMinutiaeFilter } from './minutiae/InnerMinutiaeFilter';
import { MinutiaCloudFilter } from './minutiae/MinutiaCloudFilter';
import { TopMinutiaeFilter } from './minutiae/TopMinutiaeFilter';

export class FeatureExtractor {
  static extract(raw: DoubleMatrix, dpi: number): FeatureTemplate {
    // https://sourceafis.machinezoo.com/transparency/decoded-image
    TransparencySink.current().log('decoded-image', raw);
    
    const resized = ImageResizer.resize(raw, dpi);
    // https://sourceafis.machinezoo.com/transparency/scaled-image
    TransparencySink.current().log('scaled-image', resized);
    
    const blocks = new BlockMap(resized.width, resized.height, Parameters.BLOCK_SIZE);
    // https://sourceafis.machinezoo.com/transparency/blocks
    TransparencySink.current().log('blocks', blocks);
    
    const histogram = LocalHistograms.create(blocks, resized);
    const smoothHistogram = LocalHistograms.smooth(blocks, histogram);
    const mask = SegmentationMask.compute(blocks, histogram);
    const equalized = ImageEqualization.equalize(blocks, resized, smoothHistogram, mask);
    const orientation = BlockOrientations.compute(equalized, mask, blocks);
    const smoothed = OrientedSmoothing.parallel(equalized, orientation, mask, blocks);
    const orthogonal = OrientedSmoothing.orthogonal(smoothed, orientation, mask, blocks);
    const binary = BinarizedImage.binarize(smoothed, orthogonal, mask, blocks);
    const pixelMask = SegmentationMask.pixelwise(mask, blocks);
    BinarizedImage.cleanup(binary, pixelMask);
    const inverted = BinarizedImage.invert(binary, pixelMask);
    const innerMask = SegmentationMask.inner(pixelMask);
    
    const ridges = Skeletons.create(binary, SkeletonType.RIDGES);
    const valleys = Skeletons.create(inverted, SkeletonType.VALLEYS);
    
    const minutiae = MinutiaCollector.collect(ridges, valleys);
    let template = new FeatureTemplate(raw.size(), minutiae);
    
    // https://sourceafis.machinezoo.com/transparency/skeleton-minutiae
    TransparencySink.current().log('skeleton-minutiae', template);
    
    InnerMinutiaeFilter.apply(template.minutiae, innerMask);
    // https://sourceafis.machinezoo.com/transparency/inner-minutiae
    TransparencySink.current().log('inner-minutiae', template);
    
    MinutiaCloudFilter.apply(template.minutiae);
    // https://sourceafis.machinezoo.com/transparency/removed-minutia-clouds
    TransparencySink.current().log('removed-minutia-clouds', template);
    
    template = new FeatureTemplate(template.size, TopMinutiaeFilter.apply(template.minutiae));
    // https://sourceafis.machinezoo.com/transparency/top-minutiae
    TransparencySink.current().log('top-minutiae', template);
    
    return template;
  }
}


