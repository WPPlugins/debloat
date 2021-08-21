<?php

namespace Sphere\Debloat\Base;

/**
 * Base class for scripts and stylesheets.
 * 
 * @author  asadkn
 * @since   1.0.0
 */
abstract class Asset
{
	/**
	 * @var string
	 */
	public $id;

	/**
	 * @var string
	 */
	public $url;
	public $minified_url;

	/**
	 * Return URL to get content from. Minified URL if present.
	 *
	 * @return void
	 */
	public function get_content_url()
	{
		return $this->minified_url ?: $this->url;
	}

	/**
	 * Render attributes using key values.
	 *
	 * @param array $orig_attrs Key value pair of attributes.
	 * @param array $safe       List of attributes pre-escaped.
	 * @return array Array of attributes.
	 */
	public function render_attrs($orig_attrs, $safe = [])
	{
		$attrs = [];
		foreach ($orig_attrs as $key => $value) {

			// For true, no value is needed in HTML.
			if ($value === true) {
				$attrs[] = $key;
				continue;
			}

			// Adding previously escaped, but escape again just in case it was done using 
			// different quotes originally.
			$value = !in_array($key, $safe) ? esc_attr($value) : $value;
			$attrs[] = sprintf('%s="%s"', $key, $value);
		}

		return $attrs;
    }
}