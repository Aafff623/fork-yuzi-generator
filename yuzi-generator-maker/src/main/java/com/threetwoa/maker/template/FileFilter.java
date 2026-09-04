package com.threetwoa.maker.template;

import cn.hutool.core.collection.CollUtil;
import cn.hutool.core.io.FileUtil;
import cn.hutool.core.util.StrUtil;
import com.threetwoa.maker.template.enums.FileFilterRangeEnum;
import com.threetwoa.maker.template.enums.FileFilterRuleEnum;
import com.threetwoa.maker.template.model.FileFilterConfig;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 文件过滤器
 */
public class FileFilter {

    /**
     * 常见二进制扩展名：内容规则不读取这类文件
     */
    private static final List<String> BINARY_EXTENSIONS = Arrays.asList(
            "png", "jpg", "jpeg", "gif", "bmp", "ico", "webp",
            "woff", "woff2", "ttf", "eot", "otf",
            "mp3", "mp4", "avi", "mov", "wav",
            "zip", "jar", "gz", "tar", "rar", "7z",
            "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx",
            "exe", "dll", "so", "class", "bin"
    );

    /**
     * 对某个文件或目录进行过滤，返回文件列表
     *
     * @param filePath
     * @param fileFilterConfigList
     * @return
     */
    public static List<File> doFilter(String filePath, List<FileFilterConfig> fileFilterConfigList) {
        // 根据路径获取所有文件
        List<File> fileList = FileUtil.loopFiles(filePath);
        return fileList.stream()
                .filter(file -> doSingleFileFilter(fileFilterConfigList, file))
                .collect(Collectors.toList());
    }

    /**
     * 单个文件过滤
     *
     * @param fileFilterConfigList 过滤规则
     * @param file 单个文件
     * @return 是否保留
     */
    public static boolean doSingleFileFilter(List<FileFilterConfig> fileFilterConfigList, File file) {
        String fileName = file.getName();

        // 所有过滤器校验结束的结果
        boolean result = true;

        if (CollUtil.isEmpty(fileFilterConfigList)) {
            return true;
        }

        // 仅当存在 FILE_CONTENT 规则时才读取文件内容，避免无谓读取大文件；二进制文件内容视为空串
        boolean hasFileContentRule = fileFilterConfigList.stream()
                .anyMatch(config -> FileFilterRangeEnum.FILE_CONTENT.getValue().equals(config.getRange()));
        String fileContent = "";
        if (hasFileContentRule && !isBinaryFile(file)) {
            fileContent = FileUtil.readUtf8String(file);
        }

        for (FileFilterConfig fileFilterConfig : fileFilterConfigList) {
            String range = fileFilterConfig.getRange();
            String rule = fileFilterConfig.getRule();
            String value = fileFilterConfig.getValue();

            FileFilterRangeEnum fileFilterRangeEnum = FileFilterRangeEnum.getEnumByValue(range);
            if (fileFilterRangeEnum == null) {
                continue;
            }

            // 要过滤的原内容
            String content = fileName;
            switch (fileFilterRangeEnum) {
                case FILE_NAME:
                    content = fileName;
                    break;
                case FILE_CONTENT:
                    content = fileContent;
                    break;
                default:
            }

            FileFilterRuleEnum filterRuleEnum = FileFilterRuleEnum.getEnumByValue(rule);
            if (filterRuleEnum == null) {
                continue;
            }
            switch (filterRuleEnum) {
                case CONTAINS:
                    result = content.contains(value);
                    break;
                case STARTS_WITH:
                    result = content.startsWith(value);
                    break;
                case ENDS_WITH:
                    result = content.endsWith(value);
                    break;
                case REGEX:
                    result = content.matches(value);
                    break;
                case EQUALS:
                    result = content.equals(value);
                    break;
                default:
            }

            // 有一个不满足，就直接返回
            if (!result) {
                return false;
            }
        }

        // 都满足
        return true;
    }

    /**
     * 判断是否为二进制文件：按扩展名，或前 64 字节中出现 0x00 判定
     *
     * @param file 单个文件
     * @return 是否为二进制
     */
    private static boolean isBinaryFile(File file) {
        String ext = FileUtil.extName(file);
        if (StrUtil.isNotBlank(ext) && BINARY_EXTENSIONS.contains(ext.toLowerCase())) {
            return true;
        }
        try (InputStream inputStream = new FileInputStream(file)) {
            byte[] head = new byte[64];
            int read = inputStream.read(head);
            for (int i = 0; i < read; i++) {
                if (head[i] == 0) {
                    return true;
                }
            }
            return false;
        } catch (IOException e) {
            // 读取失败按二进制处理，避免用脏数据参与内容匹配
            return true;
        }
    }
}
