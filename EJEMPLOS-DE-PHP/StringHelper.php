<?php

class StringHelper {

    public static function truncate($text, $maxLength, $suffix = "...") {

        if ($maxLength <= 0) {
            throw new Exception("maxLength debe ser mayor que 0");
        }

        if (strlen($text) <= $maxLength) {
            return $text;
        }

        return substr($text, 0, $maxLength) . $suffix;
    }

    public static function toSlug($text) {

        $text = strtolower($text);

        $text = preg_replace('/\s+/', '-', $text);

        $text = preg_replace('/[^a-z0-9-]/', '', $text);

        return trim($text, '-');
    }

    public static function countWords($text) {

        $text = trim($text);

        if ($text == "") {
            return 0;
        }

        $words = preg_split('/\s+/', $text);

        return count($words);
    }
}
?>
