"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeatureExtractor = void 0;
const BlockMap_1 = require("../primitives/BlockMap");
const FeatureTemplate_1 = require("../templates/FeatureTemplate");
const SkeletonType_1 = require("../features/SkeletonType");
const Parameters_1 = require("../configuration/Parameters");
const TransparencySink_1 = require("../transparency/TransparencySink");
const ImageResizer_1 = require("./ImageResizer");
const LocalHistograms_1 = require("./LocalHistograms");
const SegmentationMask_1 = require("./SegmentationMask");
const ImageEqualization_1 = require("./ImageEqualization");
const BlockOrientations_1 = require("./BlockOrientations");
const OrientedSmoothing_1 = require("./OrientedSmoothing");
const BinarizedImage_1 = require("./BinarizedImage");
const Skeletons_1 = require("./skeletons/Skeletons");
const MinutiaCollector_1 = require("./minutiae/MinutiaCollector");
const InnerMinutiaeFilter_1 = require("./minutiae/InnerMinutiaeFilter");
const MinutiaCloudFilter_1 = require("./minutiae/MinutiaCloudFilter");
const TopMinutiaeFilter_1 = require("./minutiae/TopMinutiaeFilter");
class FeatureExtractor {
    static extract(raw, dpi) {
        TransparencySink_1.TransparencySink.current().log('decoded-image', raw);
        const resized = ImageResizer_1.ImageResizer.resize(raw, dpi);
        TransparencySink_1.TransparencySink.current().log('scaled-image', resized);
        const blocks = new BlockMap_1.BlockMap(resized.width, resized.height, Parameters_1.Parameters.BLOCK_SIZE);
        TransparencySink_1.TransparencySink.current().log('blocks', blocks);
        const histogram = LocalHistograms_1.LocalHistograms.create(blocks, resized);
        const smoothHistogram = LocalHistograms_1.LocalHistograms.smooth(blocks, histogram);
        const mask = SegmentationMask_1.SegmentationMask.compute(blocks, histogram);
        const equalized = ImageEqualization_1.ImageEqualization.equalize(blocks, resized, smoothHistogram, mask);
        const orientation = BlockOrientations_1.BlockOrientations.compute(equalized, mask, blocks);
        const smoothed = OrientedSmoothing_1.OrientedSmoothing.parallel(equalized, orientation, mask, blocks);
        const orthogonal = OrientedSmoothing_1.OrientedSmoothing.orthogonal(smoothed, orientation, mask, blocks);
        const binary = BinarizedImage_1.BinarizedImage.binarize(smoothed, orthogonal, mask, blocks);
        const pixelMask = SegmentationMask_1.SegmentationMask.pixelwise(mask, blocks);
        BinarizedImage_1.BinarizedImage.cleanup(binary, pixelMask);
        const inverted = BinarizedImage_1.BinarizedImage.invert(binary, pixelMask);
        const innerMask = SegmentationMask_1.SegmentationMask.inner(pixelMask);
        const ridges = Skeletons_1.Skeletons.create(binary, SkeletonType_1.SkeletonType.RIDGES);
        const valleys = Skeletons_1.Skeletons.create(inverted, SkeletonType_1.SkeletonType.VALLEYS);
        const minutiae = MinutiaCollector_1.MinutiaCollector.collect(ridges, valleys);
        let template = new FeatureTemplate_1.FeatureTemplate(raw.size(), minutiae);
        TransparencySink_1.TransparencySink.current().log('skeleton-minutiae', template);
        InnerMinutiaeFilter_1.InnerMinutiaeFilter.apply(template.minutiae, innerMask);
        TransparencySink_1.TransparencySink.current().log('inner-minutiae', template);
        MinutiaCloudFilter_1.MinutiaCloudFilter.apply(template.minutiae);
        TransparencySink_1.TransparencySink.current().log('removed-minutia-clouds', template);
        template = new FeatureTemplate_1.FeatureTemplate(template.size, TopMinutiaeFilter_1.TopMinutiaeFilter.apply(template.minutiae));
        TransparencySink_1.TransparencySink.current().log('top-minutiae', template);
        return template;
    }
}
exports.FeatureExtractor = FeatureExtractor;
//# sourceMappingURL=FeatureExtractor.js.map